import type { ConfigEntry } from "../../../data/config_entries";
import type { EntityRegistryEntry } from "../../../data/entity/entity_registry";
import type { IntegrationManifest } from "../../../data/integration";
export interface ConfigEntryHealthDialogParams {
    entry: ConfigEntry;
    entities: EntityRegistryEntry[];
    manifest?: IntegrationManifest;
}
export declare const showConfigEntryHealthDialog: (element: HTMLElement, dialogParams: ConfigEntryHealthDialogParams) => void;
