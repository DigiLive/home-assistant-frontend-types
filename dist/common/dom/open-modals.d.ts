/**
 * Tracks a modal dialog. While a modal is open the browser makes everything
 * outside it inert, so an element that must stay interactive has to move into
 * the topmost container.
 */
export declare const setModalOpen: (container: HTMLElement, open: boolean) => void;
export declare const getTopModal: () => HTMLElement | undefined;
export declare const subscribeOpenModals: (listener: () => void) => void;
