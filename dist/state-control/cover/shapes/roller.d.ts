import type { CoverShape } from "./shared";
export declare const coverBottom: {
    coordAt: (value: number) => number;
    valueAt: (coord: number) => number;
};
export declare const rollingGeometry: Pick<CoverShape, "opens" | "handleAt" | "valueAt" | "targetLine">;
export declare const rollerShape: CoverShape;
export declare const panelShape: CoverShape;
export declare const shutterShape: CoverShape;
export declare const garageShape: CoverShape;
