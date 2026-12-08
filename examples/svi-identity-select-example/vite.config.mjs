import angular from '@analogjs/vite-plugin-angular';
import { readConfiguration, performCompilation, exitCodeFromResult, formatDiagnostics } from '@angular/compiler-cli';
import { spawnSync } from 'node:child_process';
import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import { defineConfig } from 'vite';

const require = createRequire(import.meta.url);

export default defineConfig(({ mode }) => {
    const project = mode.startsWith('mobile') ? 'mobile-elements' : 'elements';
    const root = `projects/${project}`;

    const tsconfig = `${root}/tsconfig.app.json`;

    return {
        plugins: [
            angular({ tsconfig }),
            {
                name: 'vi-watch-upload',
                // Angular reads external resources during compilation, outside Vite's import graph.
                buildStart() {
                    if (!this.meta.watchMode) return;
                    for (const entry of globSync(['projects/**/*', 'projects/**/.env*'], { withFileTypes: true })) {
                        if (entry.isFile()) this.addWatchFile(resolve(entry.parentPath, entry.name));
                    }
                },
                generateBundle(_options, bundle) {
                    // A plain Vite build can emit code even when Angular reports a template type error.
                    const { rootNames, options, errors } = readConfiguration(tsconfig, { noEmit: true, rootDir: resolve('projects') });
                    const { diagnostics } = performCompilation({ rootNames, options });
                    const issues = [...errors, ...diagnostics];
                    if (exitCodeFromResult(issues)) this.error(formatDiagnostics(issues));

                    if (mode.endsWith('debug')) return;
                    const bytes = Buffer.byteLength(bundle['main.js'].code);
                    if (bytes > 1_000_000) this.error('VI bundle exceeds the 1 MB production limit.');
                    if (bytes > 500_000) this.warn('VI bundle exceeds the 500 kB warning budget.');
                },
                writeBundle() {
                    if (!this.meta.watchMode) return;
                    this.info(`Uploading solution: start (${project})`);
                    const uploader = require.resolve('@sassoftware/vi-solution-extension-upload/src/upload-bundle.js');
                    const result = spawnSync(process.execPath, [uploader, '--project', project], { encoding: 'utf8' });
                    // The uploader logs an HTTP rejection but can still exit with status zero.
                    if (result.error || result.status !== 0 || !result.stdout.includes('Uploading solution: done')) {
                        this.error(`Upload failed for ${project}. Check the VI connection and bundle path in .env.`);
                    }
                    this.info(`Uploading solution: done (${project})`);
                },
            },
        ],
        resolve: { mainFields: ['module', 'main'] },
        build: {
            outDir: `dist/${project}`,
            sourcemap: mode.endsWith('debug') ? 'inline' : false,
            // VI evaluates main.js as a classic script in a shared browser window.
            rolldownOptions: {
                input: `${root}/src/main.ts`,
                output: { format: 'iife', entryFileNames: 'main.js', codeSplitting: false },
            },
        },
    };
});
