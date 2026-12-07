import type { LocalizeFunc } from "../../../common/translations/localize";
import { type ConfigPath } from "../../../common/util/config-path";
import type { ConfigValidationError } from "../../../data/config";
import type { AutomationPathRow, AutomationRowRegistry } from "./automation-path";
/** The validation errors of the config being edited, paths from its root. */
export declare const automationErrorsContext: {
    __context__: ConfigValidationError[];
};
export declare const NO_ERRORS: ConfigValidationError[];
/**
 * The row an error belongs to: the deepest visible row on its path. Rows
 * above it only contain the error, they are expanded to show it. Collapsed
 * rows keep the rows inside rendered but hidden, so they show their errors.
 */
export declare const errorOwner: (registry: AutomationRowRegistry, error: ConfigValidationError) => AutomationPathRow | undefined;
export declare const ownedErrors: (registry: AutomationRowRegistry, errors: ConfigValidationError[], row: AutomationPathRow) => ConfigValidationError[];
/**
 * The message of an error, translated when core sent a translation key the
 * frontend knows, like `required`.
 */
export declare const errorMessage: (localize: LocalizeFunc, error: ConfigValidationError, 
/** The label of the field the error is about, to name it in the message */
field?: string) => string;
export declare const fieldErrors: (localize: LocalizeFunc, errors: ConfigValidationError[], path: ConfigPath) => Record<string, string>;
/** The field of the config at `path` an error is about, if any. */
export declare const errorField: (error: ConfigValidationError, path: ConfigPath) => string | undefined;
export declare const errorText: (localize: LocalizeFunc, error: ConfigValidationError, path?: ConfigPath) => string;
export declare const errorsEqual: (a: ConfigValidationError[], b: ConfigValidationError[]) => boolean;
/**
 * Core reports errors of a block written as a single item, like
 * `default: { delay: … }`, without a list index, but the editor shows the
 * item as the first row of the block.
 */
export declare const configErrorPath: (config: unknown, path: ConfigPath) => ConfigPath;
export declare const mapErrorsToConfig: (config: unknown, errors: ConfigValidationError[]) => ConfigValidationError[];
/**
 * Whether rows of `previous` may sit at other paths in `current`, so errors
 * at their paths can point at the wrong rows. An edit replaces one item per
 * list on its way down, a move, insert or delete changes more.
 */
export declare const rowPathsShifted: (previous: unknown, current: unknown) => boolean;
export declare const targetErrorText: (localize: LocalizeFunc, error: ConfigValidationError) => string;
export declare const deviceErrorText: (localize: LocalizeFunc, error: ConfigValidationError) => string;
export declare const deviceAutomationErrorText: (localize: LocalizeFunc, kind: "triggers" | "conditions" | "actions", error: ConfigValidationError) => string;
