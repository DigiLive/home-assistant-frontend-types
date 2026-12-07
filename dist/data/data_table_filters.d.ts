export interface DataTableFilter {
    value: DataTableFiltersValue;
    items: Set<string> | undefined;
}
export type DataTableFilters = Record<string, DataTableFilter>;
export interface FloorAreasFilterValue {
    floors?: string[];
    areas?: string[];
    no_area?: boolean;
}
/** Whether a floor of the floor and area filter is picked, partly or not. */
export type FloorSelection = "all" | "some" | "none";
/**
 * Whether a floor is picked. A picked floor stands for all its areas, so a
 * floor whose areas are all picked counts as picked too.
 */
export declare const floorSelection: (value: FloorAreasFilterValue | undefined, floorId: string, areaIds: readonly string[]) => FloorSelection;
/**
 * The floor and area filter after a floor or area is ticked or unticked.
 *
 * A ticked floor stands for all its areas, so ticking a floor drops its areas
 * from the list. Unticking one area of a ticked floor keeps its other areas,
 * and ticking the last area of a floor picks the floor instead.
 *
 * @param floorAreas - The area ids of each floor, by floor id
 */
export declare const toggleFloorArea: (value: FloorAreasFilterValue | undefined, floorAreas: Readonly<Record<string, readonly string[]>>, type: "floors" | "areas", id: string, selected: boolean) => FloorAreasFilterValue;
/** What a floor and area filter looks up to find its items. */
export interface FloorAreaLookups {
    areas: string[];
    floors: string[];
}
/**
 * The floors and areas to look up for a floor and area filter. A floor whose
 * areas are all picked counts as picked, so it matches the same as ticking the
 * floor. Its search also finds the automations and scripts that target the
 * floor itself. Areas picked without their whole floor are looked up on their
 * own.
 *
 * @param floorAreas - The area ids of each floor, by floor id
 */
export declare const floorAreaLookups: (value: FloorAreasFilterValue | undefined, floorAreas: Readonly<Record<string, readonly string[]>>) => FloorAreaLookups;
export type DataTableFiltersValue = string[] | Record<"key" | string, string[]> | FloorAreasFilterValue | undefined;
export type DataTableFiltersValues = Record<string, DataTableFiltersValue>;
export type DataTableFiltersItems = Record<string, Set<string> | undefined>;
export declare const serializeFilters: (value: DataTableFilters) => {};
export declare const deserializeFilters: (value: DataTableFilters) => {};
export declare const isFilterUsed: (key: string, filter: DataTableFilter, filterName: string) => number | false;
export declare const isRelatedItemsFilterUsed: (key: string, filter: DataTableFilter, filterName: string | string[]) => Set<string>;
/**
 * Whether an item with nothing assigned (no area, device, label, category or
 * assistant) passes the filters: only a "No area" selection keeps it, any
 * selected id leaves it out.
 */
export declare const filtersMatchUnassignedItem: (filters: DataTableFiltersValues) => boolean;
