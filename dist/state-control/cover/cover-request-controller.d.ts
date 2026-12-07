import type { ReactiveControllerHost } from "lit";
import type { CoverCommand, CoverEntity, CoverRequest } from "../../data/cover";
export declare class CoverRequestController {
    private readonly _host;
    private _request?;
    private _startValue?;
    private _moving;
    constructor(_host: ReactiveControllerHost);
    get request(): CoverRequest | undefined;
    clear(): void;
    commandSent(command: CoverCommand, stateObj: CoverEntity): void;
    stateChanged(stateObj: CoverEntity): void;
    private _setRequest;
}
