import type { ReactiveController, ReactiveControllerHost } from "lit";
export interface PointerDragHandlers {
    move(ev: PointerEvent): void;
    drop(ev: PointerEvent): void;
    tap(ev: PointerEvent): void;
    cancel(): void;
}
export declare class PointerDragController implements ReactiveController {
    private _stop?;
    constructor(host: ReactiveControllerHost);
    hostDisconnected(): void;
    start(down: PointerEvent, handlers: PointerDragHandlers): void;
}
