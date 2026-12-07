import type { IFuseOptions } from "fuse.js";
import type { HaListVirtualizedItem } from "../../../components/list/ha-list-virtualized";
export interface IntegrationListItem extends HaListVirtualizedItem {
    name: string;
    domain: string;
    config_flow?: boolean;
    is_helper?: boolean;
    integrations?: string[];
    domains?: string[];
    iot_standards?: string[];
    supported_by?: string;
    cloud?: boolean;
    is_built_in?: boolean;
    overwrites_built_in?: boolean;
    is_add?: boolean;
    single_config_entry?: boolean;
    is_header?: boolean;
    is_end_space?: boolean;
    result?: "brand" | "category" | "more";
    category?: string;
    subcategory?: string;
    section?: SearchSection;
    icon?: string;
    description?: string;
    categories?: string[];
}
export type BrowseBy = "category" | "brand";
export type Connection = "local" | "cloud";
export declare const CONNECTIONS: Connection[];
export declare const ofConnection: (item: IntegrationListItem, connection?: Connection) => boolean;
export type SearchSection = "brand" | "category" | "integration" | "helper";
export declare const SEARCH_SECTIONS: SearchSection[];
export declare const MAX_SEARCH_ITEMS_PER_SECTION = 5;
export declare const searchOptions: (filter: string) => IFuseOptions<IntegrationListItem>;
export interface IntegrationCategory {
    slug: string;
    name: string;
    subcategories: {
        slug: string;
        name: string;
    }[];
}
export declare const inCategory: (categories: string[] | undefined, category?: string, subcategory?: string) => boolean;
