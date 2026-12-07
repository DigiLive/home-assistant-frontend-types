import type { LocationSelector, LocationSelectorValue } from "../../data/selector";
export declare const DEFAULT_RADIUS = 1000;
/**
 * The selector's value from its form's value. A value that never had a radius
 * falls back to the default the map draws, while a radius the user cleared is
 * left out so the field stays empty. A read-only radius is kept as is because
 * core stores it as a float.
 */
export declare const computeLocationSelectorValue: (selector: LocationSelector, value: LocationSelectorValue) => LocationSelectorValue;
