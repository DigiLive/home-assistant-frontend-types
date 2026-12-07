import { LitElement, nothing } from "lit";
import "../../../../components/ha-control-button";
import "../../../../components/ha-svg-icon";
import type { CoverControlMode, CoverEntity } from "../../../../data/cover";
export declare class HaMoreInfoCoverButtons extends LitElement {
    stateObj: CoverEntity;
    mode: CoverControlMode;
    private _localize;
    private _handleClick;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-more-info-cover-buttons": HaMoreInfoCoverButtons;
    }
}
