import { type ConfigPath } from "../../../common/util/config-path";
import type { LovelaceBadgeConfig } from "../../../data/lovelace/config/badge";
import type { LovelaceCardConfig } from "../../../data/lovelace/config/card";
import type { LovelaceSectionConfig, LovelaceSectionRawConfig } from "../../../data/lovelace/config/section";
import type { LovelaceConfig } from "../../../data/lovelace/config/types";
import type { LovelaceViewConfig } from "../../../data/lovelace/config/view";
import type { HomeAssistant } from "../../../types";
export declare const addCard: (config: LovelaceConfig, containerPath: ConfigPath, cardConfig: LovelaceCardConfig) => LovelaceConfig;
export declare const addCards: (config: LovelaceConfig, containerPath: ConfigPath, cardConfigs: LovelaceCardConfig[]) => LovelaceConfig;
export declare const addCardAtPath: (config: LovelaceConfig, path: ConfigPath, cardConfig: LovelaceCardConfig) => LovelaceConfig;
export declare const moveCardToIndex: (config: LovelaceConfig, cardPath: ConfigPath, index: number) => LovelaceConfig;
export declare const moveCardToContainer: (config: LovelaceConfig, cardPath: ConfigPath, containerPath: ConfigPath) => LovelaceConfig;
export declare const adoptViewLayout: (card: LovelaceCardConfig, target: LovelaceCardConfig) => LovelaceCardConfig;
export declare const getCardSectionConfig: (config: LovelaceConfig, path: ConfigPath) => LovelaceSectionConfig | undefined;
export declare const addView: (hass: HomeAssistant, config: LovelaceConfig, viewConfig: LovelaceViewConfig, tolerantPath?: boolean) => LovelaceConfig;
export declare const replaceView: (hass: HomeAssistant, config: LovelaceConfig, viewIndex: number, viewConfig: LovelaceViewConfig) => LovelaceConfig;
export declare const moveView: (config: LovelaceConfig, fromIndex: number, toIndex: number) => LovelaceConfig;
/**
 * Index an item ends up at after the item at `fromIndex` is moved to
 * `toIndex` in the same list.
 */
export declare const indexAfterMove: (index: number, fromIndex: number, toIndex: number) => number;
export declare const deleteView: (config: LovelaceConfig, viewIndex: number) => LovelaceConfig;
export declare const moveViewToDashboard: (hass: HomeAssistant, fromConfig: LovelaceConfig, toConfig: LovelaceConfig, viewIndex: number) => [LovelaceConfig, LovelaceConfig];
export declare const addSection: (config: LovelaceConfig, containerPath: ConfigPath, sectionConfig: LovelaceSectionRawConfig) => LovelaceConfig;
export declare const duplicateSection: (config: LovelaceConfig, sectionPath: ConfigPath) => LovelaceConfig;
export declare const addBadges: (config: LovelaceConfig, containerPath: ConfigPath, badgeConfigs: LovelaceBadgeConfig[]) => LovelaceConfig;
