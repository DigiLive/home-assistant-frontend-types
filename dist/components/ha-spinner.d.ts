import { HacSpinner } from "@home-assistant/components/spinner/scoped";
/**
 * `hac-spinner` under its existing name, named with the translated "Loading"
 * by default. Takes the same `size` and `--ha-spinner-*` variables as before.
 */
export declare class HaSpinner extends HacSpinner {
    private _localize?;
    protected defaultLabel(): string;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-spinner": HaSpinner;
    }
}
