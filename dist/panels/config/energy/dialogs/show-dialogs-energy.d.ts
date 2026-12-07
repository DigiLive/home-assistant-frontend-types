import type { EnergyEditorConfig } from "../editors/energy-editor";
export interface EnergySettingsDialogParams {
    editor: EnergyEditorConfig;
}
export declare const showEnergySettingsDialog: (element: HTMLElement, dialogParams: EnergySettingsDialogParams) => void;
