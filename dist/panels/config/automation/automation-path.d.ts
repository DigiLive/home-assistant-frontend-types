import type { ReactiveElement } from "lit";
import { ContextController } from "../../../common/decorators/consume";
import { type ConfigPath } from "../../../common/util/config-path";
import type { ConfigValidationError } from "../../../data/config";
export declare const automationPathContext: {
    __context__: ConfigPath;
};
export interface AutomationPathRow extends HTMLElement {
    readonly selected: boolean;
    /** Whether the rows inside are hidden. */
    readonly collapsed?: boolean;
    openSidebar(): void;
    expand(): void;
}
/**
 * Rows that open in the sidebar, by path. Lets the editor find the row a
 * config path belongs to, e.g. to show it or point at an error in it.
 */
export declare class AutomationRowRegistry {
    private _rows;
    private _listeners;
    private _notifyScheduled;
    register(path: ConfigPath, row: AutomationPathRow): void;
    unregister(path: ConfigPath, row: AutomationPathRow): void;
    /**
     * Calls `listener` after rows were registered, unregistered, collapsed or
     * expanded, once for all changes made in the same task. Returns the
     * function to unsubscribe.
     */
    subscribe(listener: () => void): () => void;
    rowCollapsedChanged(): void;
    private _changed;
    rowAt(path: ConfigPath): AutomationPathRow | undefined;
    pathOf(row: AutomationPathRow): ConfigPath | undefined;
    selectedPath(): ConfigPath | undefined;
    /** The rows containing `path`, outermost first. */
    rowsAlong(path: ConfigPath): AutomationPathRow[];
}
export declare const automationRowRegistryContext: {
    __context__: AutomationRowRegistry;
};
interface AutomationPathControllerOptions {
    /** Path segments this element adds to the path of its ancestor. */
    segment: () => ConfigPath;
    /** The host while it is a row that opens in the sidebar. */
    row?: () => AutomationPathRow | undefined;
}
/**
 * Consumes the path of the closest ancestor and provides it extended by the
 * host's own segment to its descendants. For a row, also finds the validation
 * errors the row owns and updates the host when they change.
 */
export declare class AutomationPathController extends ContextController {
    private readonly _options;
    path: ConfigPath;
    errors: ConfigValidationError[];
    private _configErrors;
    private _unsubscribeRegistry?;
    private _parentPath;
    private _registry?;
    private _registeredPath?;
    private _registeredRow?;
    private _collapsed?;
    private readonly _provider;
    constructor(host: ReactiveElement, _options: AutomationPathControllerOptions);
    protected contextUpdated(): void;
    hostUpdate(): void;
    hostConnected(): void;
    private _sync;
    hostUpdated(): void;
    hostDisconnected(): void;
    private _syncErrors;
    private _syncRegistration;
    private _unregister;
}
export {};
