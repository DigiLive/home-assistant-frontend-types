import { LitElement, nothing } from "lit";
import "../../../../components/ha-alert";
import "../../../../components/ha-form/ha-form";
import type { FanSpeedCardFeatureConfig, LovelaceCardFeatureContext } from "../../card-features/types";
import type { LovelaceCardFeatureEditor } from "../../types";
export declare class HuiFanSpeedCardFeatureEditor extends LitElement implements LovelaceCardFeatureEditor {
    context?: LovelaceCardFeatureContext;
    private _stateObj?;
    private _localize;
    private _config?;
    setConfig(config: FanSpeedCardFeatureConfig): void;
    private _schema;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _valueChanged;
    private _computeLabelCallback;
    private _computeHelperCallback;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "hui-fan-speed-card-feature-editor": HuiFanSpeedCardFeatureEditor;
    }
}
