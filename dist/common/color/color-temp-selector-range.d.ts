interface EntityWithColorTemp {
    attributes?: Record<string, unknown>;
}
/**
 * Kelvin bounds reported by the given entity states.
 *
 * Several lights use the overlap of their ranges, because one
 * `color_temp_kelvin` value is sent to every target. When the ranges do not
 * overlap, the result spans the widest range so it still has a valid min and
 * max. Entities without a finite range are ignored. Returns undefined when
 * nothing reports a range, so the caller keeps the selector min and max.
 */
export declare const kelvinRangeFromEntityStates: (states: Readonly<Record<string, EntityWithColorTemp | undefined>> | undefined) => {
    min: number;
    max: number;
} | undefined;
export {};
