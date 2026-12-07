import { LitElement, nothing, type PropertyValues } from "lit";
import type { CameraEntity } from "../../data/camera";
import "../ha-camera-stream";
import "../ha-icon-button";
import "../ha-spinner";
import "../ha-svg-icon";
import "./ha-camera-placeholder";
import "./ha-camera-stream-badge";
/**
 * Plays a live camera stream with its own controls, which look the same in
 * every browser: the connection of the stream, sound, picture in picture and
 * full screen. It zooms with ctrl or cmd and the scroll wheel, a pinch or a
 * double click, and pans by dragging while zoomed in. The scroll wheel alone
 * keeps scrolling the page around it.
 */
export declare class HaCameraPlayer extends LitElement {
    private _localize;
    stateObj?: CameraEntity;
    allowExoPlayer: boolean;
    /** Keeps the screen on while the player shows, like in the more info. */
    keepAwake: boolean;
    /** Fills the height it is given, with the picture in the middle. */
    fill: boolean;
    private _status;
    private _capabilities?;
    private _streamInfoCallbacks;
    private _video?;
    private _muted;
    private _controlsVisible;
    private _zoom;
    private _pictureSize?;
    private _posterSize?;
    private _storedAspectRatios?;
    private _gesture;
    private _fullscreen;
    private _pictureInPicture;
    private _wheelHint;
    private _paused;
    private _playingBeforeFullscreen;
    private _stream?;
    private _player?;
    private _viewport?;
    private _overlay?;
    private _firedAspectRatio?;
    private _pointers;
    private _multiPointer;
    private _zoomViewport;
    private _viewportResize;
    private _controlsTimeout?;
    private _lastInput?;
    private _inputChanged;
    private _wheelHintTimeout?;
    private _videoRequest;
    private _wakeLock?;
    private _wakeLockRequest;
    private _wheelListener;
    /** The microphone track sent to the camera, only on WebRTC streams. */
    get microphoneTrack(): MediaStreamTrack | undefined;
    /** Toggles sending the microphone to the camera, only on WebRTC streams. */
    toggleMicrophone(): Promise<void>;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected willUpdate(changedProps: PropertyValues<this>): void;
    protected firstUpdated(): void;
    protected updated(changedProps: PropertyValues): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _renderControls;
    /**
     * The whole picture with the part that shows, so it is clear the zoom is
     * digital and where in the picture it is. Positioned like the picture,
     * which isn't mirrored in right to left languages.
     */
    private _renderMinimap;
    private _visibilityChanged;
    /**
     * Browsers release the lock when the page is hidden, so it is requested
     * again whenever the page shows.
     */
    private _requestWakeLock;
    private _releaseWakeLock;
    private _showControls;
    private _scheduleHideControls;
    private _hasKeyboardFocus;
    private _hideControls;
    private _statusChanged;
    private _capabilitiesChanged;
    /**
     * Of the stream's picture, until then of the camera's picture last time,
     * its poster or most cameras'.
     */
    private _aspectRatio;
    private _posterSizeChanged;
    private _streamInfo;
    private _subscribeStreamInfo;
    private _showStreamInfo;
    private _updateVideo;
    /** Browsers can block playing with sound, then it plays muted instead. */
    private _ensurePlaying;
    private _bindVideo;
    private _unbindVideo;
    private _updatePaused;
    private _toggleMute;
    private _supportsPictureInPicture;
    private _pictureInPictureChanged;
    private _togglePictureInPicture;
    private _supportsFullscreen;
    private _fullscreenChanged;
    private _resumeAfterEnteringFullscreen;
    private _toggleFullscreen;
    private _updatePictureSize;
    private _storeAspectRatio;
    private _measureViewport;
    /**
     * Keeps the same part of the picture in view when the viewport or the
     * picture changes size.
     */
    private _refitZoom;
    private _canZoom;
    private _resetZoom;
    private _wheel;
    private _showWheelHint;
    private _hideWheelHint;
    private _preventDrag;
    private _doubleClick;
    private _pointerDown;
    private _pointerMove;
    private _pointerUp;
    private _pointerCancel;
    private _pointerLeave;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-camera-player": HaCameraPlayer;
    }
    interface HASSDomEvents {
        "camera-aspect-ratio-changed": {
            aspectRatio: number;
        };
    }
}
