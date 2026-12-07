import type { ConfigPath } from "../../../common/util/config-path";
import type { LocalizeFunc } from "../../../common/translations/localize";
import type { Lovelace } from "../types";
export interface DeleteBadgeParams {
    path: ConfigPath;
    silent: boolean;
}
export declare function performDeleteBadge(localize: LocalizeFunc, lovelace: Lovelace, params: DeleteBadgeParams): Promise<boolean>;
