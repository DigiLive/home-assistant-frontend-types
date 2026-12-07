/**
 * Return a copy of the list with the value in it, without adding duplicates
 * @param values - The current list
 * @param value - The value to add
 */
export declare const arrayWith: <T>(values: readonly T[] | undefined, value: T) => T[];
/**
 * Return a copy of the list without the value
 * @param values - The current list
 * @param value - The value to remove
 */
export declare const arrayWithout: <T>(values: readonly T[] | undefined, value: T) => T[];
