export type WithPrefix<T extends string, U> = {
    [K in keyof U as K extends string ? `${T}${Capitalize<K>}` : never]: U[K];
};
