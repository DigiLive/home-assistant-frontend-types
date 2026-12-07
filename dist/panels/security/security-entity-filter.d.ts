import type { HassEntities, HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistantRegistries } from "../../types";
export declare const createSecurityEntityFilter: (getStates: () => HassEntities | null | undefined, getRegistries: () => HomeAssistantRegistries | null | undefined) => (entity: HassEntity) => boolean;
