import type { SVGTemplateResult } from "lit";
import { nothing } from "lit";
export declare const VIEWBOX_SIZE = 200;
export declare const FRAME: {
    readonly left: 10;
    readonly top: 10;
    readonly right: 190;
    readonly bottom: 190;
    readonly width: 180;
    readonly height: 180;
    readonly centerX: 100;
    readonly centerY: 100;
};
export interface CoverWave {
    velocity: number;
    phase: number;
}
export interface CoverShapeInput {
    position: number;
    tiltOpenness: number;
    wave: CoverWave;
}
type Part = SVGTemplateResult | SVGTemplateResult[] | typeof nothing;
export interface CoverShapeParts {
    back?: Part;
    cover: Part;
    front?: Part;
}
export type OpeningDirection = "up" | "down" | "left";
export interface CoverShape {
    opens: OpeningDirection;
    handle?: "knob" | "gauge";
    usesWave?: boolean;
    render(input: CoverShapeInput): CoverShapeParts;
    handleAt(value: number): [number, number];
    valueAt(x: number, y: number): number;
    targetLine?(value: number): string;
}
export declare const isHorizontal: (shape: CoverShape) => boolean;
export declare const clampPercent: (value: number) => number;
export declare const valueAxis: (atEmpty: number, atFull: number) => {
    coordAt: (value: number) => number;
    valueAt: (coord: number) => number;
};
export declare const tiltGeometry: Pick<CoverShape, "opens" | "handle" | "handleAt" | "valueAt">;
export declare const horizontalLine: (y: number, inset?: number) => string;
export declare const headrail: (height: number) => import("lit-html").TemplateResult<2>;
export declare const slat: (top: number, thickness: number) => import("lit-html").TemplateResult<2>;
export {};
