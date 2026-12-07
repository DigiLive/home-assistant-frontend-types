import type { LovelaceElementConfig } from "../../elements/types";
export interface ElementAnchors {
    x: "left" | "right";
    y: "top" | "bottom";
}
export type ElementPosition = Partial<Record<ElementAnchors["x"] | ElementAnchors["y"], number>>;
export declare const elementAnchors: (config: LovelaceElementConfig) => ElementAnchors | undefined;
export declare const isMovableElement: (config: LovelaceElementConfig) => boolean;
export declare const movedStyle: (config: LovelaceElementConfig, position: ElementPosition) => Record<string, string> | undefined;
