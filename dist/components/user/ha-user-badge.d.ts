import { LitElement, nothing } from "lit";
import type { User } from "../../data/user";
import type { CurrentUser } from "../../types";
declare class UserBadge extends LitElement {
    user?: User | CurrentUser;
    private _connection?;
    protected _personEntityIds?: string[];
    private _personStates?;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-user-badge": UserBadge;
    }
}
export {};
