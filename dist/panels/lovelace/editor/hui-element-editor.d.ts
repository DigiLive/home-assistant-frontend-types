import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../components/animation/ha-fade-in";
import "../../../components/ha-alert";
import "../../../components/skeleton/ha-skeleton";
import "../../../components/skeleton/ha-skeleton-text";
import "../../../components/ha-yaml-editor";
import type { HaYamlEditor } from "../../../components/ha-yaml-editor";
import type { LovelaceConfig } from "../../../data/lovelace/config/types";
import type { HomeAssistant } from "../../../types";
import type { LovelaceConfigForm, LovelaceGenericElementEditor } from "../types";
import type { EditDetailElementEvent, EditSubElementEvent, GUIModeChangedEvent } from "./types";
export interface ConfigChangedEvent<T extends object = object> {
    config: T;
    error?: string;
    guiModeAvailable?: boolean;
}
declare global {
    interface HASSDomEvents {
        "config-changed": ConfigChangedEvent;
        "GUImode-changed": GUIModeChangedEvent;
        "edit-detail-element": EditDetailElementEvent;
        "edit-sub-element": EditSubElementEvent;
    }
}
export interface UIConfigChangedEvent<T extends object = object> extends Event {
    detail: {
        config: T;
    };
}
export declare abstract class HuiElementEditor<T extends object = object, C = any> extends LitElement {
    hass: HomeAssistant;
    lovelace?: LovelaceConfig;
    context?: C;
    inDialog: boolean;
    private _config?;
    protected _configElement?: LovelaceGenericElementEditor;
    private _subElementEditorConfig?;
    private _guiMode;
    private _errors?;
    private _warnings?;
    private _guiSupported?;
    private _loading;
    private _yamlError;
    _yamlEditor?: HaYamlEditor;
    private _loadCount;
    get value(): T | undefined;
    set value(config: T | undefined);
    private _setConfig;
    get hasWarning(): boolean;
    get hasError(): boolean;
    get GUImode(): boolean;
    set GUImode(guiMode: boolean);
    toggleMode(): Promise<void>;
    focusYamlEditor(): void;
    protected getConfigElement(): Promise<LovelaceGenericElementEditor | undefined>;
    protected getConfigForm(): Promise<LovelaceConfigForm | undefined>;
    protected renderConfigElement(): TemplateResult;
    private _renderSubElement;
    private _subElementChanged;
    private _goBack;
    private _editSubElement;
    private _renderLoading;
    protected render(): TemplateResult;
    protected updated(changedProperties: PropertyValues<this>): void;
    private _handleUIConfigChanged;
    private _handleYAMLChanged;
    protected unloadConfigElement(): Promise<void>;
    protected loadConfigElement(): Promise<void>;
    private _updateConfigElement;
    private _ignoreKeydown;
    static styles: CSSResultGroup;
}
