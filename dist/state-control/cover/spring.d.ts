export interface SpringOptions {
    stiffness?: number;
    damping?: number;
}
export declare class PercentSpring {
    value: number;
    velocity: number;
    jumpTo(value: number): boolean;
    moveTo(goal: number, dt: number, { stiffness, damping }?: SpringOptions): boolean;
}
