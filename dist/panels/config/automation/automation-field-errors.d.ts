import { ContextController } from "../../../common/decorators/consume";
import { type ConfigPath } from "../../../common/util/config-path";
import type { ConfigValidationError } from "../../../data/config";
/**
 * @summary The fields whose errors an editor shows next to the field, so
 * the sidebar doesn't list them again.
 */
export declare class InlineErrorFields {
    private readonly _onChange;
    private _fields;
    constructor(_onChange: () => void);
    /** `fields` are paths relative to the row. */
    set(owner: object, fields: ConfigPath[]): void;
    delete(owner: object): void;
    /** Whether an error at `path`, relative to the row, is shown inline. */
    has(path: ConfigPath): boolean;
}
export declare const automationInlineErrorFieldsContext: {
    __context__: InlineErrorFields;
};
interface AutomationFieldErrorsOptions {
    /** Fields the host shows the error of, see `InlineErrorFields`. */
    inlineFields?: string[];
    /** The key below the path whose fields the host edits, like `repeat`. */
    key?: string;
}
/**
 * @summary Validation errors of the config at the host's path.
 *
 * Consumes the errors and the path of the closest ancestor and updates the
 * host when the errors it exposes change.
 */
export declare class AutomationFieldErrorsController extends ContextController {
    fields: Record<string, string>;
    /** Errors that belong to the row at exactly the path, see `errorOwner`. */
    rowErrors: ConfigValidationError[];
    path: ConfigPath;
    private _i18n?;
    private _errors;
    private _path;
    private _registry?;
    private _inlineErrorFields?;
    private _inlineFields?;
    private readonly _key;
    private _claimedIn?;
    constructor(host: ConstructorParameters<typeof ContextController>[0], options?: AutomationFieldErrorsOptions);
    /** Changes the fields the host shows the error of, like when it hides some. */
    set inlineFields(fields: string[]);
    private _claims;
    private _nestedFieldErrors;
    /** First error message of each key inside a field, keyed by the key. */
    nestedFieldErrors(field: string): Record<string, string>;
    /** The error of a field as a whole, not of something inside it. */
    ownFieldError(field: string): ConfigValidationError | undefined;
    /** The first error of a field the host edits. */
    fieldError(field: string): ConfigValidationError | undefined;
    /** The errors at or inside `path`, relative to the host's path. */
    errorsAt(path: ConfigPath): ConfigValidationError[];
    private _fieldErrors;
    private _formErrorLabel?;
    private _formError?;
    /**
     * An ha-form `computeError` that names the field in its error, like
     * "Entity is required.", as the error is shown above the field.
     */
    formError<S extends {
        name: string;
    }>(computeLabel: (schema: S) => string, 
    /** The error of a form field, for forms that don't use the config keys */
    errorOf?: (field: string) => ConfigValidationError | undefined): (message: string, schema: S) => string;
    private _unsubscribeRegistry?;
    hostConnected(): void;
    hostDisconnected(): void;
    protected contextUpdated(): void;
    private _claimInlineFields;
    private _sync;
}
export {};
