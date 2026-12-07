import type { FrontendLocaleData } from "../../../../data/translation";
import type { ClockCardConfig, ClockCardDatePart, ClockCardDatePreset } from "../types";
/**
 * Normalized date configuration used by clock card renderers. A preset wins
 * over parts.
 */
interface ClockCardDateConfig {
    parts: ClockCardDatePart[];
    preset?: ClockCardDatePreset;
}
/**
 * Date presets offered before the custom parts editor. `short` to `full`
 * follow the locale's standard date styles, `iso` is ISO 8601 (YYYY-MM-DD).
 */
export declare const CLOCK_CARD_DATE_PRESETS: readonly ClockCardDatePreset[];
export declare const isClockCardDatePreset: (value: unknown) => value is ClockCardDatePreset;
/**
 * Resolves the locale and time zone for a clock card from the user's locale,
 * the server time zone and the card's configuration. Applies the optional
 * `time_format` override to the locale and falls back to the user's preferred
 * time zone.
 */
export declare const resolveClockCardLocale: (userLocale: FrontendLocaleData, serverTimeZone: string, config: Pick<ClockCardConfig, "time_format" | "time_zone">) => {
    locale: FrontendLocaleData;
    timeZone: string;
};
/**
 * All selectable date tokens exposed by the clock card editor.
 */
export declare const CLOCK_CARD_DATE_PARTS: readonly ClockCardDatePart[];
/**
 * Returns a normalized date config from a card configuration object.
 */
export declare const getClockCardDateConfig: (config?: Pick<ClockCardConfig, "date_format">) => ClockCardDateConfig;
/**
 * Checks whether the clock configuration resolves to any visible date output.
 */
export declare const hasClockCardDate: (config?: Pick<ClockCardConfig, "date_format">) => boolean;
/**
 * Converts a normalized date config into Intl.DateTimeFormat options.
 *
 * Separator tokens are ignored. If multiple tokens target the same Intl field,
 * the last one wins.
 */
export declare const getClockCardDateTimeFormatOptions: (dateConfig: ClockCardDateConfig) => Intl.DateTimeFormatOptions;
/**
 * Formats a date with one of the presets.
 */
export declare const formatClockCardDatePreset: (date: Date, preset: ClockCardDatePreset, language: string, timeZone?: string) => string;
/**
 * Approximates a preset as custom date parts in the given language, so
 * switching from a preset to custom starts from what the user already sees.
 * Literal text the parts can't express, such as "de" in Spanish, is dropped,
 * and each part renders in its standalone form.
 */
export declare const getClockCardDatePresetParts: (preset: ClockCardDatePreset, language: string) => ClockCardDatePart[];
/**
 * Builds the final date string from literal date tokens.
 *
 * Value tokens are localized through Intl.DateTimeFormat. Separator tokens are
 * always rendered literally. A default space is only inserted between adjacent
 * value tokens.
 */
export declare const formatClockCardDate: (date: Date, dateConfig: ClockCardDateConfig, language: string, timeZone?: string) => string;
export {};
