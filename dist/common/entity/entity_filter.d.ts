import type { HomeAssistant } from "../../types";
type EntityCategory = "none" | "config" | "diagnostic";
export interface EntityFilter {
    domain?: string | string[];
    device_class?: string | string[];
    device?: string | null | (string | null)[];
    area?: string | null | (string | null)[];
    floor?: string | null | (string | null)[];
    label?: string | string[];
    entity_category?: EntityCategory | EntityCategory[];
    hidden_platform?: string | string[];
    hidden_domains?: string | string[];
}
export type EntityFilterFunc = (entityId: string) => boolean;
export type EntityFilterSources = Pick<HomeAssistant, "states" | "entities" | "devices" | "areas" | "floors">;
export declare const generateEntityFilter: (states: HomeAssistant["states"], entities: HomeAssistant["entities"], devices: HomeAssistant["devices"], areas: HomeAssistant["areas"], floors: HomeAssistant["floors"], filter: EntityFilter) => EntityFilterFunc;
export declare const findEntities: (entities: string[], filters: EntityFilterFunc[]) => string[];
export declare const findFilteredEntities: (sources: EntityFilterSources, filters: EntityFilter[]) => string[];
export {};
