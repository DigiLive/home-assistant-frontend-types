import type { HassEntities } from "home-assistant-js-websocket";
import type { EnergyPreferences } from "./energy";
import type { StatisticsMetaData } from "./recorder";
export type EnergySuggestionSlot = "grid_import" | "grid_export" | "solar" | "battery_charge" | "battery_discharge" | "home" | "device" | "gas" | "device_gas" | "water" | "device_water";
export type EnergySuggestionTab = "electricity" | "gas" | "water";
export interface EnergyMeterSuggestion {
    statisticId: string;
    tab: EnergySuggestionTab;
    slots: EnergySuggestionSlot[];
}
export interface EnergySuggestionInput {
    statistics: StatisticsMetaData[];
    preferences: EnergyPreferences;
    states: HassEntities;
    dismissed?: string[];
}
export interface EnergySuggestionEditor {
    /** The editor page under the tab that adds the meter */
    kind: "grid" | "solar" | "battery" | "home" | "device" | "gas" | "water";
    /** The field of the new item the meter is preselected in */
    stat: "stat_energy_from" | "stat_energy_to" | "stat_consumption";
}
export declare const ENERGY_SUGGESTION_EDITORS: Record<EnergySuggestionSlot, EnergySuggestionEditor>;
export declare const configuredStatisticIds: (preferences: EnergyPreferences) => Set<string>;
/**
 * Energy, gas and water sensors with statistics that aren't in the energy
 * preferences yet. The device class decides the tab; the user picks the slot.
 */
export declare const computeEnergySuggestions: (input: EnergySuggestionInput) => EnergyMeterSuggestion[];
/**
 * The dismissed statistics with the new ones added, dropping statistics that
 * no longer exist.
 */
export declare const updateDismissedSuggestions: (dismissed: string[], statisticIds: string[], statistics: StatisticsMetaData[]) => string[];
/** The dismissed statistics without the restored one. */
export declare const restoreDismissedSuggestion: (dismissed: string[], statisticId: string) => string[];
