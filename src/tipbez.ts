export type Transform<T> = (data: T[]) => T[];

export type Where<T> = <K extends keyof T>(key: K, value: T[K]) => Transform<T>;

export type Sort<T> = <K extends keyof T>(key: K) => Transform<T>;

export type Group<T, K extends keyof T> = {
    key: T[K];
    items: T[];
};

export type GroupBy<T> = <K extends keyof T>(key: K) => Transform<Group<T, K>>;

export type GroupTransform<T, K extends keyof T> = (groups: Group<T, K>[]) => Group<T, K>[];

export type Having<T> = <K extends keyof T>(predicate: (group: Group<T, K>) => boolean) => GroupTransform<T, K>;

type ValidateOrder<T, Steps extends unknown[]> = Steps extends []
    ? Transform<T>
    : Steps extends [infer First, ...infer Rest]
        ? First extends Where<T>
            ? ValidateOrder<T, Rest>
            : First extends GroupBy<T>
                ? Rest extends [Where<T>, ...unknown[]]
                    ? never
                    : ValidateOrder<T, Rest>
                : First extends Having<T>
                    ? Rest extends [Where<T>, ...unknown[]]
                        ? never
                        : Rest extends [GroupBy<T>, ...unknown[]]
                            ? never
                            : ValidateOrder<T, Rest>
                    : First extends Sort<T>
                        ? Rest extends [Where<T>, ...unknown[]]
                            ? never
                            : Rest extends [GroupBy<T>, ...unknown[]]
                                ? never
                                : Rest extends [Having<T>, ...unknown[]]
                                    ? never
                                    : ValidateOrder<T, Rest>
                        : never
        : never;

type PipelineStep<T> = Where<T> | GroupBy<T> | Having<T> | Sort<T>;

export function query<T, S extends PipelineStep<T>[]>(...steps: S): ValidateOrder<T, S> {
    return ((data: T[]): T[] => {
        let result: unknown = data;
        for (const step of steps) {
            result = step(result);
        }
        return result as T[];
    }) as ValidateOrder<T, S>;
}

export function where<T, K extends keyof T>(key: K, value: T[K]): Transform<T> {
    return (data: T[]): T[] => data.filter(item => item[key] === value);
}

export function sort<T, K extends keyof T>(key: K): Transform<T> {
    return (data: T[]): T[] => [...data].sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (av < bv) return -1;
        if (av > bv) return 1;
        return 0;
    });
}

export function groupBy<T, K extends keyof T>(key: K): Transform<Group<T, K>> {
    return (data: T[]): Group<T, K>[] => {
        const groupsMap: Record<string, Group<T, K>> = {};
        for (const item of data) {
            const groupKey = String(item[key]);
            if (!groupsMap[groupKey]) {
                groupsMap[groupKey] = { key: item[key], items: [] };
            }
            groupsMap[groupKey].items.push(item);
        }
        return Object.values(groupsMap);
    };
}

export function having<T, K extends keyof T>(predicate: (group: Group<T, K>) => boolean): GroupTransform<T, K> {
    return (groups: Group<T, K>[]): Group<T, K>[] => groups.filter(predicate);
}