import type { CoverWave } from "./shapes/shared";
export declare class WaveMotion implements CoverWave {
    velocity: number;
    phase: number;
    private _position;
    reset(position: number): void;
    jumpTo(position: number): void;
    moveTo(position: number, dt: number): boolean;
}
