import type { HassEntity } from "home-assistant-js-websocket";
import { LitElement, nothing } from "lit";
import "../../../components/timer-list/ha-timer-list";
declare class MoreInfoTimerList extends LitElement {
    stateObj?: HassEntity;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "more-info-timer_list": MoreInfoTimerList;
    }
}
export {};
