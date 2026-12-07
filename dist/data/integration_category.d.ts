import type { LocalizeFunc } from "../common/translations/localize";
import type { IntegrationCategoryIcons } from "./icons";
export declare const integrationCategoryName: (localize: LocalizeFunc, slug: string) => string;
export declare const integrationCategoryIcon: (icons: IntegrationCategoryIcons | undefined, slug: string) => string | undefined;
export declare const inIntegrationCategory: (categories: string[] | undefined, slug: string) => boolean;
