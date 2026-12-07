import { LitElement, nothing } from "lit";
import type { LocalizeKeys } from "../common/translations/localize";
import "../components/ha-button";
import "../components/ha-icon-button";
import "../components/ha-toast";
import type { HomeAssistant } from "../types";
export type ToastText = string | {
    translationKey: LocalizeKeys;
    args?: Record<string, string | number>;
};
export interface ShowToastParams {
    id?: string;
    message: ToastText;
    supportingText?: ToastText;
    announceMessage?: ToastText;
    action?: ToastActionParams;
    secondaryAction?: ToastActionParams;
    dismiss?: () => void;
    duration?: number;
    dismissable?: boolean;
    bottomOffset?: number;
}
export interface ToastActionParams {
    action: () => void;
    primary?: boolean;
    icon?: string;
    keepOpen?: boolean;
    text: ToastText;
}
declare class NotificationManager extends LitElement {
    hass: HomeAssistant;
    private _notifications;
    private _stack?;
    private _toasts;
    private _anonymousId;
    private _home?;
    connectedCallback(): void;
    private _modalsChanged;
    private _moveToTopModal;
    showDialog(parameters: ShowToastParams): Promise<void>;
    private _toastClosed;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _renderAction;
    private _localizeText;
    private _buttonClicked;
    private _secondaryButtonClicked;
    private _runAction;
    private _dismissClicked;
    private _getNotification;
    private _getToast;
    private _closeNotification;
    private _removeNotification;
    private _showStack;
    private _hideStack;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "notification-manager": NotificationManager;
    }
    interface HASSDomEvents {
        "hass-notification": ShowToastParams;
    }
}
export {};
