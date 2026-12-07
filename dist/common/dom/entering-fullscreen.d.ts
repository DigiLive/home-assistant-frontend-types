/**
 * How long after the full screen button the companion apps hide the page for
 * the change, and after that how long they keep it hidden. A later hide ends
 * streams as usual.
 */
export declare const FULLSCREEN_ENTER_TIME = 1000;
/**
 * Marks that the full screen button was pressed to enter full screen. The
 * companion apps hide the page for a moment then, which shouldn't end a
 * stream. Leaving full screen isn't marked, so locking the phone or leaving
 * the app right after it always ends the streams.
 */
export declare const startEnteringFullscreen: () => void;
/** Ends it early, like when the browser denies full screen. */
export declare const cancelEnteringFullscreen: () => void;
export declare const isEnteringFullscreen: () => boolean;
/**
 * Whether the page is hidden by entering full screen, which hides it only
 * once. Any later hiding is the user leaving, so each stream gets true only
 * once per entering.
 */
export declare const claimFullscreenEnterHide: (stream: object) => boolean;
