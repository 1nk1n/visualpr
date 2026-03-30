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

export function query<T>(...steps: ((data: any) => any)[]): Transform<T> {
    return (data: T[]): T[] => {
        let result: any = data;
        for (const step of steps) {
            result = step(result);
        }
        return result as T[];
    };
}

export const where: Where<any> = (key, value) => {
    return (data: any[]) => data.filter(item => item[key] === value);
};

export const sort: Sort<any> = (key) => {
    return (data: any[]) => [...data].sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (av < bv) return -1;
        if (av > bv) return 1;
        return 0;
    });
};

export const groupBy: GroupBy<any> = (key) => {
    return (data: any[]): Group<any, any>[] => {
        const groupsMap: Record<string, Group<any, any>> = {};
        for (const item of data) {
            const groupKey = String(item[key]);
            if (!groupsMap[groupKey]) {
                groupsMap[groupKey] = { key: item[key], items: [] };
            }
            groupsMap[groupKey].items.push(item);
        }
        return Object.values(groupsMap);
    };
};

export const having: Having<any> = (predicate) => {
    return (groups: Group<any, any>[]) => groups.filter(predicate);
};