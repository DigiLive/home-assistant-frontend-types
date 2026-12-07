interface CollectionKeyConfig {
    collection_key?: string;
}
export declare const energyCollectionKeySchema: {
    readonly name: "collection_key";
    readonly required: false;
    readonly selector: {
        readonly text: {
            readonly prefix: "energy_";
        };
    };
};
export declare const collectionKeyToFormData: <T extends CollectionKeyConfig>(config: T) => T;
export declare const collectionKeyFromFormData: <T extends CollectionKeyConfig>(data: T) => T;
export {};
