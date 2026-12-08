import DocumentManagerIntegration from './document-manager-integration';

describe('Document manager registration', () => {
  it('returns the configured linked files when a manager is selected', () => {
    expect.assertions(2);
    const [single, multiple] = new DocumentManagerIntegration().getDocumentManagers();
    single.onClick(files => expect(files.map(file => file.fileName)).toEqual(['test_file_1.txt']));
    multiple.onClick(files => expect(files.map(file => file.fileName)).toEqual([
      'test_file_1.txt', 'test_file_2.docx', 'test_file_3.png',
    ]));
  });
});
