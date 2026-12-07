import type { Connection } from "home-assistant-js-websocket";
import type { HaDurationData } from "../components/ha-duration-input";
import type { HomeAssistant, ServiceCallResponse } from "../types";
export type TimerListTimerStatus = "active" | "paused" | "finished" | "cancelled";
export interface TimerListTimer {
    timer_id: string;
    name: string | null;
    status: TimerListTimerStatus;
    created_duration: number;
    total_duration: number;
    created_at: string;
    finishes_at: string | null;
    paused_remaining: number | null;
    ended_at: string | null;
    remaining: number;
}
export declare enum TimerListEntityFeature {
    CREATE_TIMER = 1,
    PAUSE_TIMER = 2,
    CANCEL_TIMER = 4,
    ADD_TIME = 8,
    REMOVE_TIMER = 16,
    FINISH_TIMER = 32
}
export type TimerListMessage = {
    type: "timers";
    timers: TimerListTimer[];
} | {
    type: "change";
    event_type: "created" | "paused" | "unpaused" | "time_changed" | "finished" | "cancelled" | "removed";
    timer: TimerListTimer;
    delta?: number;
};
export declare const applyTimerListMessage: (timers: TimerListTimer[], message: TimerListMessage) => TimerListTimer[];
export declare const subscribeTimerListTimers: (connection: Connection, entity_id: string, callback: (timers: TimerListTimer[]) => void) => Promise<() => Promise<void>>;
export declare const timerListTimerRemaining: (timer: TimerListTimer, now?: number) => number;
export declare const formatTimerListRemaining: (remaining: number) => string;
export declare const timerListTimerVisible: (timer: TimerListTimer, now?: number) => boolean;
export declare const sortTimerListTimers: (timers: TimerListTimer[], now?: number) => TimerListTimer[];
export declare const createTimerListTimer: (callService: HomeAssistant["callService"], entity_id: string, duration: HaDurationData, name?: string) => Promise<ServiceCallResponse>;
export declare const addTimerListTimerTime: (callService: HomeAssistant["callService"], entity_id: string, timer_id: string, duration: HaDurationData) => Promise<ServiceCallResponse>;
export declare const callTimerListTimerAction: (callService: HomeAssistant["callService"], entity_id: string, action: "pause_timer" | "unpause_timer" | "cancel_timer" | "remove_timer", timer_id: string) => Promise<ServiceCallResponse>;
