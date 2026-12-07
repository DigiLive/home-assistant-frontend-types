import type { NetworkData } from "../../../../../components/chart/ha-network-graph";
import type { ZHADevice } from "../../../../../data/zha";
import type { HomeAssistant } from "../../../../../types";
export declare const VIRTUAL_PARENT_PREFIX = "virtual_";
export declare const SPACER_PREFIX = "spacer_";
export declare function createZHANetworkChartData(devices: ZHADevice[], hass: HomeAssistant, element: Element, isMobileSize: boolean): NetworkData;
