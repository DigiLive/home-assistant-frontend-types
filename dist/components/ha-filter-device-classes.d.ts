import { HaFilterStates } from "./ha-filter-states";
export declare class HaFilterDeviceClasses extends HaFilterStates {
    private _entityStates?;
    private _deviceClasses;
    protected firstUpdated(): void;
    protected willUpdate(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-device-classes": HaFilterDeviceClasses;
    }
}
