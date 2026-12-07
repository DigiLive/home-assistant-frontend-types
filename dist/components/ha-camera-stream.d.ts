import { LitElement, nothing, type PropertyValues } from "lit";
import { type CameraCapabilities, type CameraEntity } from "../data/camera";
import { type CameraStreamStatus, type CameraStreamType } from "../data/camera-streams";
import "./camera/ha-camera-placeholder";
import "./ha-hls-player";
import "./ha-mjpeg-player";
import "./ha-web-rtc-player";
export type { CameraStreamStatus, CameraStreamType, } from "../data/camera-streams";
export declare class HaCameraStream extends LitElement {
    private _config;
    private _api;
    private _connection;
    private _formatters?;
    stateObj?: CameraEntity;
    aspectRatio?: number;
    fitMode?: "cover" | "contain" | "fill";
    controls: boolean;
    muted: boolean;
    allowExoPlayer: boolean;
    /**
     * Shows an MJPEG stream in a player that can also open it picture in
     * picture, which copies its frames into a video while open.
     */
    mjpegVideo: boolean;
    /**
     * Loads the poster first to tell its size with
     * `camera-poster-size-changed`, so a player can make room for it before
     * the stream loads.
     */
    measurePoster: boolean;
    private _posterUrl?;
    private _connected;
    private _capabilities?;
    private _hlsStreams?;
    private _webRtcStreams?;
    private _loadedStreams;
    private _hlsInApp;
    private _webRtcFailed;
    private _mjpegImageFailed;
    private _webRtcPlayer?;
    private _mjpegPlayer?;
    private _visiblePlayer?;
    private _visibleStreamType?;
    private _status?;
    private _capabilitiesRequest;
    private _thumbnailApi;
    willUpdate(changedProps: PropertyValues): void;
    private get _unavailable();
    /** The microphone track sent to the camera, only on WebRTC streams. */
    get microphoneTrack(): MediaStreamTrack | undefined;
    /** The video of the shown stream. */
    get videoElement(): HTMLVideoElement | undefined;
    /**
     * The size of the shown stream's picture, before it is fit into the
     * player. Undefined until it is known.
     */
    get pictureSize(): {
        width: number;
        height: number;
    } | undefined;
    /** Opens the video of the shown stream picture in picture. */
    requestPictureInPicture(): Promise<void>;
    /** Toggles sending the microphone to the camera, only on WebRTC streams. */
    toggleMicrophone(): Promise<void>;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected updated(changedProps: PropertyValues<this>): void;
    private _computeStatus;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _renderStream;
    private _currentStreams;
    /** Returns the request number, so an older request can be dropped. */
    private _clearCapabilities;
    private _getCapabilities;
    private _resetStreams;
    private _restartMjpeg;
    private _setLoaded;
    private _getPosterUrl;
    private _handleImageLoad;
    private _handleImageError;
    private _handleMjpegLoad;
    private _handleHlsLoad;
    private _handleExoPlayerChanged;
    private _handleWebRtcLoad;
    private _handleHlsStreams;
    private _handleWebRtcStreams;
    private _streams;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-camera-stream": HaCameraStream;
    }
    interface HASSDomEvents {
        load: undefined;
        "stream-type-changed": {
            type?: CameraStreamType;
        };
        "camera-capabilities-changed": {
            capabilities?: CameraCapabilities;
        };
        "camera-stream-status-changed": CameraStreamStatus;
        "camera-poster-size-changed": {
            size?: {
                width: number;
                height: number;
            };
        };
        streams: {
            hasAudio: boolean;
            hasVideo: boolean;
            codecs?: string[];
        };
    }
}
