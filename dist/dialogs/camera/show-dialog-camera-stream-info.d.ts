import type { CameraStreamStatus, StreamType } from "../../data/camera-streams";
export interface CameraStreamInfo {
    status: CameraStreamStatus;
    /** The stream types the camera supports, undefined while unknown */
    supportedTypes?: StreamType[];
}
export interface CameraStreamInfoDialogParams {
    /** Calls back with the current info right away and on every change */
    subscribe: (callback: (info: CameraStreamInfo) => void) => () => void;
}
export declare const showCameraStreamInfoDialog: (element: HTMLElement, params: CameraStreamInfoDialogParams) => Event;
