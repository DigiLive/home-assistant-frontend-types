import { kelvinRangeFromEntityStates } from "../../common/color/color-temp-selector-range";
import type { Selector } from "../../data/selector";
type EntityStates = Parameters<typeof kelvinRangeFromEntityStates>[0];
/**
 * Value a selector already displays when no field value is set.
 * Used when enabling an optional service/trigger/condition field.
 */
export declare const getSelectorFallbackValue: (selector: Selector, entityStates?: EntityStates) => unknown;
export {};
