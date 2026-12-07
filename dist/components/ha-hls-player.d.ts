import type { PropertyValues, TemplateResult } from "lit";
import { LitElement } from "lit";
import "./ha-alert";
export declare class HaHLSPlayer extends LitElement {
    private _localize;
    private _config;
    private _api;
    private _connection;
    entityid?: string;
    url?: string;
    posterUrl?: string;
    aspectRatio?: number;
    fitMode?: "cover" | "contain" | "fill";
    controls: boolean;
    muted: boolean;
    autoPlay: boolean;
    playsInline: boolean;
    allowExoPlayer: boolean;
    private _videoEl;
    private _error?;
    private _errorIsFatal;
    private _url?;
    private _hlsPolyfillInstance?;
    private _exoPlayer;
    private _exoPlayerResize;
    private static streamCount;
    private _hiddenCleanupTimeout?;
    private _cleanUpCount;
    private _handleVisibilityChange;
    /** The video that plays the stream, undefined while the app plays it. */
    get videoElement(): HTMLVideoElement | undefined;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected render(): TemplateResult;
    protected updated(changedProps: PropertyValues<this>): void;
    /** Starts the stream again, replacing a start that is still pending. */
    private _restartHls;
    private _getStreamUrlFromEntityId;
    private _startHls;
    private _renderHLSExoPlayer;
    private _resizeExoPlayer;
    private _isLLHLSSupported;
    private _renderHLSPolyfill;
    private _renderHLSNative;
    private _cleanUp;
    private _resetError;
    private _setFatalError;
    private _setRetryableError;
    private _reportStreams;
    private _loadedData;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HASSDomEvents {
        "exoplayer-changed": {
            active: boolean;
        };
    }
    interface HTMLElementTagNameMap {
        "ha-hls-player": HaHLSPlayer;
    }
}
