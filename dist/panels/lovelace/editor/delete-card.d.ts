import type { ConfigPath } from "../../../common/util/config-path";
import type { LocalizeFunc } from "../../../common/translations/localize";
import type { Lovelace } from "../types";
export interface DeleteCardParams {
    path: ConfigPath;
    silent: boolean;
}
export declare function performDeleteCard(localize: LocalizeFunc, lovelace: Lovelace, params: DeleteCardParams): Promise<boolean>;
