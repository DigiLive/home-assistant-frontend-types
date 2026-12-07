import type { CSSResultGroup, TemplateResult } from "lit";
import "../ha-switch";
import { HaListItemBase } from "./ha-list-item-base";
/**
 * @element ha-list-item-switch
 * @extends {HaListItemBase}
 *
 * @summary
 * List row with a switch at the end. The whole row is the label of the
 * switch, so clicking anywhere on it toggles the switch. The headline names the
 * switch for assistive technology and the supporting text describes it.
 *
 * The switch is its own tab stop, so the row does not join the roving tabindex
 * of a parent list. Outside a list, the row has no role.
 *
 * Everything in the row is part of the label, so it has no `end` slot and the
 * `start` slot is for icons and avatars only. For a row with other controls
 * next to the switch, use `ha-list-item-base` with an `ha-switch` and its
 * `accessibleLabel`.
 *
 * @slot start - Leading icon or avatar.
 * @slot headline - Primary text (overrides the `headline` attribute). Names the switch.
 * @slot supporting-text - Secondary text (overrides the `supporting-text` attribute). Describes the switch.
 *
 * @csspart switch - The `ha-switch`. It only shows the state; the row handles input.
 *
 * @attr {boolean} checked - Whether the switch is on.
 * @attr {boolean} haptic - Vibrates on toggle. Only use when the change is applied right away.
 *
 * @fires change - The switch was toggled. Read the new state from `checked` on the row.
 */
export declare class HaListItemSwitch extends HaListItemBase {
    checked: boolean;
    haptic: boolean;
    private _input?;
    connectedCallback(): void;
    focus(options?: FocusOptions): void;
    activate(): void;
    protected _renderBase(inner: TemplateResult): TemplateResult;
    protected _renderInner(): TemplateResult;
    private _inputChanged;
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-list-item-switch": HaListItemSwitch;
    }
}
