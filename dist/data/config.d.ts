import type { ConfigPath } from "../common/util/config-path";
import type { HomeAssistant } from "../types";
export interface ConfigValidationError {
    message: string;
    /** The path in the config as it was sent, `[]` when core does not know. */
    path: ConfigPath;
    code: string | null;
    translation_key: string | null;
    translation_domain: string | null;
    translation_placeholders: Record<string, unknown>;
}
export interface ValidConfig {
    valid: true;
    error: null;
    errors: [];
}
export interface InvalidConfig {
    valid: false;
    error: string;
    /** Paths are relative to the section. */
    errors: ConfigValidationError[];
}
type ValidKeys = "triggers" | "actions" | "conditions";
export type ValidationSectionKeys = Partial<Record<ValidKeys, string>>;
export declare const validateConfig: <T extends Partial<Record<ValidKeys, unknown>>>(hass: HomeAssistant, config: T) => Promise<Record<keyof T, ValidConfig | InvalidConfig>>;
/**
 * Flattens a `validate_config` result into errors with paths from the config
 * root. `sectionKeys` names the config key of a section when it differs from
 * the key it is validated under, e.g. `{ actions: "sequence" }` for scripts.
 */
export declare const validationResultErrors: (result: Partial<Record<ValidKeys, ValidConfig | InvalidConfig>>, sectionKeys?: ValidationSectionKeys) => ConfigValidationError[];
export declare const validateConfigErrors: (hass: HomeAssistant, config: Partial<Record<ValidKeys, unknown>>, sectionKeys?: ValidationSectionKeys) => Promise<ConfigValidationError[]>;
export interface ConfigSaveError {
    message: string;
    errors: ConfigValidationError[];
}
/**
 * Reads the errors of a failed config save. Errors that are not about the
 * config, like a network error, only have a message.
 */
export declare const parseConfigSaveError: (err: unknown) => ConfigSaveError;
export {};
