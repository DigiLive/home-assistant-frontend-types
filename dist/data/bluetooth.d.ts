import { type Connection, type UnsubscribeFunc } from "home-assistant-js-websocket";
import type { Store } from "home-assistant-js-websocket/dist/store";
import type { DataTableRowData } from "../components/data-table/ha-data-table";
import type { HomeAssistant } from "../types";
import type { ConfigEntry } from "./config_entries";
import type { DeviceRegistryEntry } from "./device/device_registry";
export interface BluetoothDeviceData extends DataTableRowData {
    address: string;
    connectable: boolean;
    manufacturer_data: Record<string, string>;
    name: string;
    rssi: number;
    service_data: Record<string, string>;
    service_uuids: string[];
    source: string;
    time: number;
    tx_power: number | null;
    raw: string | null;
}
export interface BluetoothConnectionData extends DataTableRowData {
    address: string;
    source: string;
}
export type HaScannerType = "usb" | "uart" | "remote" | "unknown";
export interface BluetoothScannerDetails {
    source: string;
    connectable: boolean;
    name: string;
    adapter: string;
    scanner_type?: HaScannerType;
}
export type BluetoothScannersDetails = Record<string, BluetoothScannerDetails>;
export interface BluetoothAllocationsData {
    source: string;
    slots: number;
    free: number;
    allocated: string[];
}
export type BluetoothScannerMode = "active" | "passive";
export type BluetoothScannerRequestedMode = BluetoothScannerMode | "auto";
export interface BluetoothScannerState {
    source: string;
    adapter: string;
    current_mode: BluetoothScannerMode | null;
    requested_mode: BluetoothScannerRequestedMode | null;
}
export declare const isScannerStateMismatch: (state: BluetoothScannerState) => boolean;
export interface BluetoothAdapterDevice {
    device: DeviceRegistryEntry;
    entry: ConfigEntry;
}
/**
 * Splits the Bluetooth adapters into enabled and disabled ones. An adapter is
 * a device with a Bluetooth connection that belongs to a `bluetooth` config
 * entry. Config entries without such a device (for example ignored discoveries
 * or removed proxies) are not adapters, unless they are disabled, so they can
 * still be enabled again.
 */
export declare const getBluetoothAdapters: (devices: HomeAssistant["devices"], configEntries: ConfigEntry[]) => {
    enabledDevices: BluetoothAdapterDevice[];
    disabledDevices: BluetoothAdapterDevice[];
    disabledEntriesWithoutDevice: ConfigEntry[];
};
export declare const subscribeBluetoothScannersDetailsUpdates: (conn: Connection, store: Store<BluetoothScannersDetails>) => Promise<UnsubscribeFunc>;
export declare const subscribeBluetoothScannersDetails: (conn: Connection, callbackFunction: (bluetoothScannersDetails: BluetoothScannersDetails) => void) => UnsubscribeFunc;
export declare const subscribeBluetoothAdvertisements: (conn: Connection, callbackFunction: (bluetoothDeviceData: BluetoothDeviceData[]) => void) => UnsubscribeFunc;
export declare const subscribeBluetoothConnectionAllocations: (conn: Connection, callbackFunction: (bluetoothAllocationsData: BluetoothAllocationsData[]) => void, configEntryId?: string) => Promise<() => Promise<void>>;
export declare const subscribeBluetoothScannerState: (conn: Connection, callbackFunction: (scannerState: BluetoothScannerState) => void, configEntryId?: string) => Promise<() => Promise<void>>;
