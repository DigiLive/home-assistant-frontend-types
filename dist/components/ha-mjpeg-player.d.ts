import { LitElement, nothing } from "lit";
/**
 * Shows an MJPEG stream as an image, like any browser can. Picture in
 * picture only works with a video, so while it is open, the image is copied
 * into a canvas that a hidden video plays. The video only plays then, so
 * browsers don't offer picture in picture on their own.
 */
export declare class HaMjpegPlayer extends LitElement {
    src?: string;
    alt?: string;
    aspectRatio?: number;
    fitMode?: "cover" | "contain" | "fill";
    private _loaded;
    private _canCopy;
    private _imageEl?;
    private _videoEl?;
    private _canvas?;
    private _stream?;
    private _loadCheckInterval?;
    private _drawInterval?;
    private _copyingFrame;
    /** The video for picture in picture, undefined when it can't be shown. */
    get videoElement(): HTMLVideoElement | undefined;
    /** The size of the stream's frames, undefined until the first one. */
    get pictureSize(): {
        width: number;
        height: number;
    } | undefined;
    /**
     * Starts copying the image into the video and opens it picture in
     * picture. Stops copying again when it can't be opened.
     */
    requestPictureInPicture(): Promise<void>;
    /** Loads the stream again and waits for its first frame. */
    restart(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected firstUpdated(): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _startLoadCheck;
    private _stopLoadCheck;
    private _checkLoaded;
    private _setLoaded;
    /** An image from another origin can't be copied out of a canvas. */
    private _testCopy;
    private _copyFrame;
    private _drawFrame;
    private _stopVideo;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-mjpeg-player": HaMjpegPlayer;
    }
}
