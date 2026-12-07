import type { VisibilityCondition } from "../../panels/lovelace/common/validate-condition";
/**
 * Drop entries that are not condition objects, at any depth. A single
 * condition mapping is wrapped in an array. Returns the same array when it
 * is an array and every entry is valid.
 */
export declare const dropInvalidConditions: (conditions: VisibilityCondition | VisibilityCondition[]) => VisibilityCondition[];
