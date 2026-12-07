import type { HassEntities, HassEntity, HassEntityAttributeBase, HassEntityBase } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../types";
import type { EntityRegistryDisplayEntry, ExtEntityRegistryEntry } from "./entity/entity_registry";
interface GroupEntityAttributes extends HassEntityAttributeBase {
    entity_id: string[];
    order: number;
    auto?: boolean;
    view?: boolean;
    control?: "hidden";
}
export interface GroupEntity extends HassEntityBase {
    attributes: GroupEntityAttributes;
}
export declare const computeGroupDomain: (stateObj: GroupEntity) => string | undefined;
/** Member entity IDs of a group, or undefined if it is not a group. */
export declare const computeGroupMemberIds: (stateObj: HassEntity, entry?: Pick<ExtEntityRegistryEntry, "capabilities"> | null) => string[] | undefined;
export type GroupMemberEntry = EntityRegistryDisplayEntry & Required<Pick<EntityRegistryDisplayEntry, "platform" | "translation_key">>;
/**
 * Registry entries of the members of a group in the domain of the group that
 * have translations, or an empty list if it is not a group.
 */
export declare const computeGroupMemberEntries: (stateObj: HassEntity, entities: HomeAssistant["entities"]) => GroupMemberEntry[];
/**
 * Drops groups that have a member in `entityIds`, at any depth (a hidden
 * group in between still counts). A group with no listed member stays, so
 * hiding its bulbs doesn't read "All off".
 */
export declare const filterGroupsWithListedMembers: (entityIds: string[], states: HassEntities) => string[];
export {};
