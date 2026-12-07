import type { HassEntityAttributeBase, HassEntityBase } from "home-assistant-js-websocket";
import { CoverEntityFeature } from "./feature/cover_entity_feature";
export { CoverEntityFeature };
export declare const DEFAULT_COVER_FAVORITE_POSITIONS: number[];
export type CoverControlMode = "position" | "tilt";
export type CoverAction = "open" | "close" | "stop";
export type CoverCommand = {
    mode: CoverControlMode;
    action: CoverAction;
} | {
    mode: CoverControlMode;
    action: "set";
    value: number;
};
export interface CoverRequest {
    mode: CoverControlMode;
    value: number;
}
export interface CoverSwipe {
    action: "open" | "close";
    passedHalfway: boolean;
}
export interface CoverDrag {
    value: number;
    swipe?: CoverSwipe;
}
export declare const coverSupportsPosition: (stateObj: CoverEntity) => boolean;
export declare const coverSupportsTiltPosition: (stateObj: CoverEntity) => boolean;
export declare const coverSupportsAnyPosition: (stateObj: CoverEntity) => boolean;
export declare const coverSupportsSetValue: (stateObj: CoverEntity, mode: CoverControlMode) => boolean;
export declare const coverHasPositionControls: (stateObj: CoverEntity) => boolean;
export declare const coverHasTiltControls: (stateObj: CoverEntity) => boolean;
export declare const defaultCoverMode: (stateObj: CoverEntity) => CoverControlMode;
export declare const coverModeAttribute: (mode: CoverControlMode) => "current_position" | "current_tilt_position";
export declare const coverCommandService: ({ mode, action }: CoverCommand) => string;
export declare const coverCommandData: (stateObj: CoverEntity, command: CoverCommand) => Record<string, unknown>;
export declare function isFullyOpen(stateObj: CoverEntity): boolean;
export declare function isFullyClosed(stateObj: CoverEntity): boolean;
export declare function coverOpenTiltPosition(stateObj: CoverEntity): number;
export declare function coverClosedTiltPositions(stateObj: CoverEntity): number[];
export declare function coverTiltAngle(stateObj: CoverEntity, tilt: number): number;
export declare function coverTiltOpenness(stateObj: CoverEntity, tilt: number): number;
export declare function isFullyOpenTilt(stateObj: CoverEntity): boolean;
export declare function isFullyClosedTilt(stateObj: CoverEntity): boolean;
export declare function isOpening(stateObj: CoverEntity): boolean;
export declare function isClosing(stateObj: CoverEntity): boolean;
export declare function isMoving(stateObj: CoverEntity): boolean;
export declare function isTiltOnly(stateObj: CoverEntity): boolean;
export declare function canOpen(stateObj: CoverEntity): boolean;
export declare function canClose(stateObj: CoverEntity): boolean;
export declare function canStop(stateObj: CoverEntity): boolean;
export declare function canOpenTilt(stateObj: CoverEntity): boolean;
export declare function canCloseTilt(stateObj: CoverEntity): boolean;
export declare function canStopTilt(stateObj: CoverEntity): boolean;
interface CoverEntityAttributes extends HassEntityAttributeBase {
    current_position?: number;
    current_tilt_position?: number;
    open_tilt_position?: number;
    closed_tilt_positions?: number[];
    tilt_start_angle?: number;
    tilt_end_angle?: number;
    supported_speeds?: string[];
}
export interface CoverEntity extends HassEntityBase {
    attributes: CoverEntityAttributes;
}
export declare const coverCurrentValue: (stateObj: CoverEntity, mode: CoverControlMode) => number | undefined;
declare global {
    interface HASSDomEvents {
        "cover-command": CoverCommand;
        "cover-drag-changed": {
            drag?: CoverDrag;
        };
    }
}
