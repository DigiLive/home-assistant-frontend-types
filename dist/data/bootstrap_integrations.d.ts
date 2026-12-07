import type { Connection, UnsubscribeFunc } from "home-assistant-js-websocket";
export type BootstrapPhase = "preparing" | "setup" | "wrap_up" | "starting" | "running";
export interface BootstrapProgress {
    phase: BootstrapPhase;
    elapsed: number;
    integrations: {
        total: number | null;
        done: number;
        failed: string[];
    };
    active: Record<string, number>;
}
export interface StartupProgressView {
    phase: BootstrapPhase;
    percent?: number;
    done: number;
    total: number | null;
    elapsed?: number;
    active: [domain: string, seconds: number][];
    failed: string[];
    finished: boolean;
}
export type StartupTransition = "show" | "finish" | "none";
export declare const subscribeBootstrapProgress: (connection: Connection, callback: (message: BootstrapProgress) => void) => Promise<UnsubscribeFunc>;
export declare const computeStartupProgress: (progress: BootstrapProgress | undefined, coreState: string) => StartupProgressView;
export declare const startupTransition: (oldState: string | undefined, newState: string) => StartupTransition;
