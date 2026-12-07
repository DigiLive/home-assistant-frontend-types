import type { HassEntity } from "home-assistant-js-websocket";
import type { CSSResultGroup, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../components/entity/state-info";
declare class StateCardMediaPlayer extends LitElement {
    private _formatEntityState?;
    private _api;
    stateObj: HassEntity;
    inDialog: boolean;
    protected render(): TemplateResult;
    private _computePrimaryText;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "state-card-media_player": StateCardMediaPlayer;
    }
}
export {};
