import { LitElement, nothing } from "lit";
import "../ha-button";
import "../ha-icon-button";
import "../ha-svg-icon";
import "../progress/ha-progress-bar";
export declare class HaTimerList extends LitElement {
    entityId?: string;
    hideCreate: boolean;
    createAtEnd: boolean;
    private _stateObj?;
    private _i18n;
    private _connection;
    private _api;
    private _timers?;
    private _subscribedEntityId?;
    private _unsubTimers?;
    private _interval?;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private _updateSubscription;
    protected updated(): void;
    private _unsubscribe;
    private _clearInterval;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _showCreateDialog;
    private _addMinute;
    private _togglePause;
    private _cancelOrRemove;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-timer-list": HaTimerList;
    }
}
