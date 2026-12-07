import type { ConfigPath } from "../../../../common/util/config-path";
import type { LovelaceSectionRawConfig } from "../../../../data/lovelace/config/section";
import type { LovelaceConfig } from "../../../../data/lovelace/config/types";
import type { Lovelace } from "../../types";
export interface EditSectionDialogParams {
    lovelace?: Lovelace;
    lovelaceConfig: LovelaceConfig;
    saveConfig: (config: LovelaceConfig) => void;
    path: ConfigPath;
    newSection?: LovelaceSectionRawConfig;
}
export declare const showEditSectionDialog: (element: HTMLElement, editSectionDialogParams: EditSectionDialogParams) => void;
