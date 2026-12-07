import type { BatteryDirectionsPowerConfig, BatterySourceTypeEnergyPreference, PowerConfig } from "../../../../data/energy";
export type PowerType = "none" | "standard" | "inverted" | "two_sensors";
export type BatteryMode = "total" | "directions";
export declare const BATTERY_DIRECTIONS: readonly [{
    readonly key: "from_grid";
    readonly energy: "stat_energy_from_grid";
    readonly power: "stat_rate_from_grid";
    readonly charge: true;
}, {
    readonly key: "from_solar";
    readonly energy: "stat_energy_from_solar";
    readonly power: "stat_rate_from_solar";
    readonly charge: true;
}, {
    readonly key: "to_home";
    readonly energy: "stat_energy_to_home";
    readonly power: "stat_rate_to_home";
    readonly charge: false;
}, {
    readonly key: "to_grid";
    readonly energy: "stat_energy_to_grid";
    readonly power: "stat_rate_to_grid";
    readonly charge: false;
}];
export type BatteryDirection = (typeof BATTERY_DIRECTIONS)[number];
export declare const getBatteryMode: (source?: BatterySourceTypeEnergyPreference) => BatteryMode | undefined;
/**
 * Extracts the power type from a PowerConfig object.
 */
export declare function getPowerTypeFromConfig(powerConfig?: PowerConfig, statRate?: string): PowerType;
/**
 * Creates an initial PowerConfig from existing config or legacy stat_rate.
 */
export declare function getInitialPowerConfig(powerConfig?: PowerConfig, statRate?: string): PowerConfig;
/**
 * Checks that the power config is complete for the selected power type.
 */
export declare function isPowerConfigValid(powerType: PowerType, powerConfig: PowerConfig): boolean;
/**
 * Builds an exclude list for power statistics from existing sources.
 */
export declare function buildPowerExcludeList(sources: {
    stat_rate?: string;
    power_config?: PowerConfig;
}[], currentPowerConfig: PowerConfig, currentStatRate?: string): string[];
/**
 * Returns the statistics the other batteries use in either mode. The edited
 * battery can't reuse them.
 */
export declare function buildBatteryExcludeList(sources: BatterySourceTypeEnergyPreference[], current?: BatterySourceTypeEnergyPreference): string[];
/**
 * Returns the entity id of the power sensor the backend generated for a saved
 * source, if any. Inverted, two sensor and battery direction configs get such
 * a helper, its entity id is stored in `stat_rate`. Returns nothing while the
 * config differs from the saved one, as the helper doesn't match the edited
 * config yet.
 */
export declare function getPowerHelperEntityId(source: {
    stat_rate?: string;
    power_config?: PowerConfig | BatteryDirectionsPowerConfig;
} | undefined, currentPowerConfig: PowerConfig | BatteryDirectionsPowerConfig): string | undefined;
