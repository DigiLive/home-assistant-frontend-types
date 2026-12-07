import type { ZHADevice } from "../../../../../data/zha";
/** Link quality below which a device sits at the edge of its radio range. */
export declare const WEAK_LQI = 30;
/** Link quality from which a device is comfortably connected. */
export declare const STRONG_LQI = 60;
/** Battery percentage at or below which a device is listed as running low. */
export declare const LOW_BATTERY = 20;
/** How the link quality of a device reads on its own. */
export type SignalBand = "strong" | "fair" | "weak" | "unknown";
/**
 * The bands of the distribution bar, worsening from left to right. An offline
 * device gets its own: its last link quality says nothing about how it is
 * doing now.
 */
export type BarBand = "strong" | "fair" | "weak" | "offline";
export declare const BAR_BANDS: BarBand[];
export type BandCounts = Record<BarBand | "unknown", number>;
/** Findings that stop a device from working. */
export type AttentionKey = "offline" | "setup_unfinished";
/** Findings that are worth knowing but do not stop anything. */
export type WorthALookKey = "weak_signal" | "low_battery";
/** What the page reports on a device. */
export type FindingKey = AttentionKey | WorthALookKey;
/**
 * Findings that stop a device from working. Listed with their devices right
 * on the page, like repairs.
 */
export declare const NEEDS_ATTENTION: AttentionKey[];
/**
 * Findings that are worth knowing but do not stop anything. Each has its own
 * subpage, reached from a single row on the page.
 */
export declare const WORTH_A_LOOK: WorthALookKey[];
export type Findings = Record<FindingKey, ZHADevice[]>;
/** Readings that live in the registries and entity states rather than in the device list. */
export interface DeviceReadings {
    /** Battery percentage, or null when the device has no battery sensor. */
    batteryLevel: (device: ZHADevice) => number | null;
    /** Whether the device is disabled in the device registry. */
    isDisabled: (device: ZHADevice) => boolean;
    /**
     * Whether the entity registry holds any entity of the device, disabled ones
     * included. The device list only carries entities that were added.
     */
    hasRegisteredEntities: (device: ZHADevice) => boolean;
}
export type PowerSource = "mains" | "battery";
/** The registry ids of all devices that own at least one entity. */
export declare const devicesWithEntities: (entities: Record<string, {
    device_id?: string | null;
}> | {
    device_id?: string | null;
}[]) => Set<string>;
/** The devices the page reports on: everything except the coordinator. */
export declare const managedDevices: (devices: ZHADevice[]) => ZHADevice[];
/** Link quality per device IEEE, as reported by its neighbours. */
export type LinkQualities = Record<string, number>;
/**
 * The link quality the neighbour tables report for each device. The value of
 * the last packet swings with every message; a neighbour table entry is the
 * router's own running estimate of the link and reads much steadier. zigpy
 * rescans the tables every few hours, so it can lag behind a sudden change.
 *
 * An end device uses the entry of the router it is a child of: that is the
 * link it actually depends on. A router routes over the whole mesh, so it
 * uses the best entry any neighbour reports, whatever the relationship: a
 * router with one good link is still reachable, and a single neighbour whose
 * firmware reports near-zero values for everything does not drag it down.
 * An end device without a current parent entry falls back to its last
 * packet. Unavailable routers are skipped, as their tables may be stale.
 */
export declare const neighborLinkQualities: (devices: ZHADevice[]) => LinkQualities;
/**
 * The link quality shown for a device: from the neighbour tables when they
 * list it, otherwise from its last packet.
 */
export declare const linkQuality: (device: ZHADevice, links?: LinkQualities) => number | null;
export declare const signalBand: (device: ZHADevice, links?: LinkQualities) => SignalBand;
export declare const countBands: (devices: ZHADevice[], links?: LinkQualities) => BandCounts;
/**
 * ZHA reports "Mains" for mains-powered devices and "Battery or Unknown" for
 * everything else. The latter is shown as battery: in practice it is almost
 * always a battery device.
 */
export declare const powerSource: (device: ZHADevice) => PowerSource | undefined;
/**
 * A device that joined the network but never finished its setup: it is known
 * to the coordinator, yet has no entities at all. The device list only
 * carries entities that were added, so one whose entities are all disabled
 * would look the same; the entity registry tells the two apart.
 * `pairing_status` would say so directly, but it only travels with the
 * pairing events, not with the device list this page is built on.
 */
export declare const isSetupUnfinished: (device: ZHADevice, readings: Pick<DeviceReadings, "hasRegisteredEntities">) => boolean;
/** When the device was last heard from, or undefined for an empty or malformed stamp. */
export declare const lastSeenAt: (device: ZHADevice) => Date | undefined;
/**
 * Map each end device to the router that lists it as a child, so a weak
 * device can be traced to the neighbour it depends on. Routers are left out:
 * they route over the whole mesh, so a "Child" entry between two routers says
 * nothing about a dependency. An unavailable router's table is skipped, as in
 * the network visualization: it may still list a child that has long since
 * moved to another router.
 */
export declare const parentByIeee: (devices: ZHADevice[]) => Record<string, string>;
export declare const findings: (devices: ZHADevice[], readings: DeviceReadings, links?: LinkQualities) => Findings;
/**
 * How many devices need attention. A device that is both offline and not set
 * up is counted once.
 */
export declare const attentionCount: (found: Findings) => number;
/**
 * Order devices by area, so devices in the same room sit together.
 * Unassigned devices come last. Within an area, devices are ordered by name,
 * or keep their incoming order (for example worst reading first) when no
 * name function is given.
 */
export declare const sortByArea: (devices: ZHADevice[], areaName: (device: ZHADevice) => string | undefined, deviceName: ((device: ZHADevice) => string) | null, compare?: (a: string, b: string) => number) => ZHADevice[];
