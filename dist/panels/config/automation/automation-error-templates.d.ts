import { nothing } from "lit";
import type { LocalizeFunc } from "../../../common/translations/localize";
import type { ConfigPath } from "../../../common/util/config-path";
import "../../../components/ha-alert";
import "../../../components/ha-svg-icon";
import "../../../components/ha-tooltip";
import type { ConfigValidationError } from "../../../data/config";
export declare const renderRowErrorIcon: (localize: LocalizeFunc, errors: ConfigValidationError[], path: ConfigPath, label: string) => typeof nothing | import("lit-html").TemplateResult<1>;
/** Lists errors with their path relative to `path`. */
export declare const renderErrorsAlert: (localize: LocalizeFunc, errors: ConfigValidationError[], path?: ConfigPath, slot?: string) => typeof nothing | import("lit-html").TemplateResult<1>;
