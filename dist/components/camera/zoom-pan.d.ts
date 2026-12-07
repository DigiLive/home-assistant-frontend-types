/**
 * Zoom and pan of a picture in a viewport, applied as
 * `translate(x, y) scale(scale)` with the transform origin at the top left
 * of the viewport.
 */
export interface ZoomPan {
    scale: number;
    x: number;
    y: number;
}
export interface ZoomPanSize {
    width: number;
    height: number;
}
export interface ZoomPanRect extends ZoomPanSize {
    x: number;
    y: number;
}
/**
 * The viewport and where the picture shows in it before zooming, with bars
 * next to it when their aspect ratios differ.
 */
export interface ZoomPanViewport extends ZoomPanSize {
    picture: ZoomPanRect;
}
export declare const ZOOM_PAN_IDENTITY: ZoomPan;
export declare const MAX_ZOOM = 5;
export declare const isZoomed: (zoomPan: ZoomPan) => boolean;
/**
 * The viewport with the picture fit in its middle, like `object-fit:
 * contain`. Without the size of the picture, it fills the viewport.
 */
export declare const fitPicture: ({ width, height }: ZoomPanSize, pictureSize?: ZoomPanSize) => ZoomPanViewport;
/** Keeps the scale in range and the bars next to the picture out of view. */
export declare const clampZoomPan: ({ scale, x, y }: ZoomPan, viewport: ZoomPanViewport, maxScale?: number) => ZoomPan;
/**
 * Zooms to a new scale while the point under the cursor or between the
 * fingers stays where it is. The point is relative to the viewport.
 */
export declare const zoomAtPoint: (zoomPan: ZoomPan, scale: number, point: {
    x: number;
    y: number;
}, viewport: ZoomPanViewport, maxScale?: number) => ZoomPan;
export declare const panBy: (zoomPan: ZoomPan, dx: number, dy: number, viewport: ZoomPanViewport, maxScale?: number) => ZoomPan;
/**
 * Keeps the part of the picture in the middle of the viewport there when the
 * viewport or the picture changes size, like when turning a phone.
 */
export declare const refitZoomPan: (zoomPan: ZoomPan, oldViewport: ZoomPanViewport, newViewport: ZoomPanViewport, maxScale?: number) => ZoomPan;
/**
 * The part of the picture that shows, as fractions of the picture between 0
 * and 1.
 */
export declare const visiblePart: ({ scale, x, y }: ZoomPan, { width, height, picture }: ZoomPanViewport) => ZoomPanRect;
