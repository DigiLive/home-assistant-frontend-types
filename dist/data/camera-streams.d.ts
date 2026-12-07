export declare const STREAM_TYPE_HLS = "hls";
export declare const STREAM_TYPE_WEB_RTC = "web_rtc";
export type StreamType = typeof STREAM_TYPE_HLS | typeof STREAM_TYPE_WEB_RTC;
export declare const MJPEG_STREAM = "mjpeg";
export type CameraStreamType = StreamType | typeof MJPEG_STREAM;
export interface CameraStream {
    type: CameraStreamType;
    visible: boolean;
}
/** What a player reported, `hasVideo: false` means it failed to load. */
export interface CameraStreamTracks {
    hasAudio: boolean;
    hasVideo: boolean;
}
export interface CameraStreamSelectionOptions {
    supportedTypes?: StreamType[];
    hlsStreams?: CameraStreamTracks;
    webRtcStreams?: CameraStreamTracks;
}
/**
 * Decides which players are rendered and which one is shown. Hidden players
 * are still loading in the background.
 */
export declare const selectCameraStreams: ({ supportedTypes, hlsStreams, webRtcStreams, }: CameraStreamSelectionOptions) => CameraStream[];
export type CameraStreamDisconnectReason = "home_assistant" | "stream_failed";
/** What the player tells the user about the connection of its stream. */
export interface CameraStreamStatus {
    /** The stream that is shown, undefined until the camera's types are known */
    type?: CameraStreamType;
    /** The shown stream has not played its first frame yet */
    connecting: boolean;
    /** A faster stream that connects in the background to replace the shown one */
    upgrading?: CameraStreamType;
    /** The shown stream has sound */
    hasAudio: boolean;
    /** The app plays the shown stream in its own player, over the page */
    inApp?: boolean;
    /** The camera is unavailable, no stream is started */
    unavailable?: boolean;
    /** Home Assistant is disconnected, or the only stream failed */
    disconnected?: CameraStreamDisconnectReason;
}
export declare const computeCameraStreamStatus: (streams: CameraStream[], loaded: ReadonlySet<CameraStreamType>, hlsStreams?: CameraStreamTracks, webRtcStreams?: CameraStreamTracks) => CameraStreamStatus;
