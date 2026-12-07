import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "./ha-switch";
export declare const pushSupported: boolean;
declare class HaPushNotificationsToggle extends LitElement {
    disabled: boolean;
    accessibleLabel?: string;
    private _localize;
    private _api;
    private _pushChecked;
    private _loading;
    protected render(): TemplateResult;
    connectedCallback(): Promise<void>;
    private _handlePushChange;
    private _subscribePushNotifications;
    private _unsubscribePushNotifications;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-push-notifications-toggle": HaPushNotificationsToggle;
    }
}
export {};
