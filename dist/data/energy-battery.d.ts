import type { HassEntity } from "home-assistant-js-websocket";
import type { BatterySourceTypeEnergyPreference } from "./energy";
export declare const batteryCapacityUnits: string[];
export declare const getBatteryCapacity: (source: BatterySourceTypeEnergyPreference, states: Record<string, HassEntity | undefined> | undefined) => number | undefined;
