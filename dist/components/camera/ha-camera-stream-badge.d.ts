import { LitElement, nothing } from "lit";
import type { CameraStreamStatus, CameraStreamType } from "../../data/camera-streams";
/** Names of the protocols, the same in every language. */
export declare const CAMERA_STREAM_TYPE_NAMES: Record<CameraStreamType, string>;
/**
 * @element ha-camera-stream-badge
 *
 * @summary Shows over a camera stream whether it is live. Selecting it
 * shows how it is connected.
 */
export declare class HaCameraStreamBadge extends LitElement {
    private _localize;
    status?: CameraStreamStatus;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-camera-stream-badge": HaCameraStreamBadge;
    }
}
