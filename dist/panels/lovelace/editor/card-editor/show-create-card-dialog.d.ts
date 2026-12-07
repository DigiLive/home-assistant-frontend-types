import type { ConfigPath } from "../../../../common/util/config-path";
import type { LovelaceConfig } from "../../../../data/lovelace/config/types";
export interface CreateCardDialogParams {
    lovelaceConfig: LovelaceConfig;
    saveConfig: (config: LovelaceConfig) => void;
    path: ConfigPath;
    suggestedCards?: string[];
    entities?: string[];
}
export declare const importCreateCardDialog: () => Promise<typeof import("./hui-dialog-create-card")>;
export declare const showCreateCardDialog: (element: HTMLElement, createCardDialogParams: CreateCardDialogParams) => void;
