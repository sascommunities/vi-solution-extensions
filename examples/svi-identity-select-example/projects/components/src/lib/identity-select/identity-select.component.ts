import {
  Component,
  input,
  ChangeDetectorRef,
  inject,
  CUSTOM_ELEMENTS_SCHEMA,
  OnInit,
  ChangeDetectionStrategy
} from "@angular/core";
import { Control, ControlMemberApi, UserGroup } from "@sassoftware/vi-api/control";
import { PageMode, PageModel } from "@sassoftware/vi-api/page-model";
import { IdentitySelectAttributes } from "./identity-select.control";
import { NgElement, WithProperties } from "@angular/elements";
import { IdentitySelectProperties } from "@sassoftware/vi-api/elements";

declare global {
    interface HTMLElementTagNameMap {
        'svi-identity-select': NgElement & WithProperties<IdentitySelectProperties>
    }
}

@Component({
    selector: "sol-identity-select",
    templateUrl: "./identity-select.component.html",
    styleUrl: "./identity-select.component.scss",
    changeDetection: ChangeDetectionStrategy.OnPush,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class IdentitySelectionExampleComponent implements OnInit {
    readonly childNode = input<Control<IdentitySelectAttributes>>();
    readonly pageModel = input<PageModel>();
    readonly controlApi = input.required<ControlMemberApi<IdentitySelectAttributes, "STRING">>();

    private readonly cdRef = inject(ChangeDetectorRef);

    public get inViewMode(): boolean {
        return this.controlApi().page.getMode() === PageMode.View;
    }

    public get inDesignMode(): boolean {
        return this.controlApi().page.getMode() === PageMode.Design;
    }

    public get selectedIdentities(): UserGroup[] {
        const fieldValue = this.controlApi().control.getFieldValue();
        return fieldValue ? JSON.parse(fieldValue) : [];
    }

    public set selectedIdentities(value: UserGroup[]) {
        this.controlApi().control.setFieldValue(JSON.stringify(value));
    }

    public get filterByGroups(): any {
        const groups = this.childNode()?.typeAttributes?.filterByGroups?.map((group) => group.id);
        return groups?.length
            ? {
                byGroups: groups,
                includeNestedMembers: this.childNode()?.typeAttributes?.includeNestedMembers ?? false,
                includeFilteredGroups: this.childNode()?.typeAttributes?.includeFilteredGroups ?? false,
            }
            : undefined;
    }

    public ngOnInit(): void {
        this.controlApi().page.onChange(() => this.cdRef.detectChanges());
        this.controlApi().page.onPropertyChange(() => this.cdRef.detectChanges());
        this.controlApi().control.state.onChange(() => this.cdRef.detectChanges());
    }

    public onModelChanged(event: any): void {
        this.selectedIdentities = event.detail;
        this.cdRef.detectChanges();
    }
}
