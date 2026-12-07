import { type QueryParamValues } from "./query-params";
export declare const energyEditorQueryParamConfig: {
    readonly string: readonly ["stat_energy_from", "stat_energy_to", "stat_consumption"];
};
export type EnergyEditorQueryParams = QueryParamValues<typeof energyEditorQueryParamConfig>;
export declare const createEnergyEditorQueryString: (values: EnergyEditorQueryParams) => string;
