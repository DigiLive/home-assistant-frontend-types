import type { ConfigPath } from "../../../../common/util/config-path";
import type { Lovelace } from "../../types";
export interface CreateSectionDialogParams {
    lovelace: Lovelace;
    containerPath: ConfigPath;
}
export declare const showCreateSectionDialog: (element: HTMLElement, params: CreateSectionDialogParams) => void;
export declare const showSelectSectionStrategyDialog: (element: HTMLElement, params: CreateSectionDialogParams) => void;
