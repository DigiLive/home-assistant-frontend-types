/** Where a value is in a config, e.g. `["actions", 0, "then", 1]`. */
export type ConfigPath = (string | number)[];
export declare const stringifyPath: (path: ConfigPath) => string;
export declare const pathEquals: (a: ConfigPath, b: ConfigPath) => boolean;
export declare const pathStartsWith: (path: ConfigPath, prefix: ConfigPath) => boolean;
/** Formats a path the way it reads in YAML, e.g. `actions[1].then[0].delay`. */
export declare const formatPath: (path: ConfigPath) => string;
