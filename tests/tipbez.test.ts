import { describe, it, expect } from 'vitest';
import { query, where, sort, groupBy, having } from '../src/tipbez';

type User = {
    id: number;
    name: string;
    surname: string;
    age: number;
    city: string;
};

const users: User[] = [
    { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
    { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
    { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" },
    { id: 4, name: "Mike", surname: "Doe", age: 35, city: "LA" },
];

describe('проверка порядка операций', () => {
    it('правильный порядок: where -> where -> sort', () => {
        const pipeline = query<User>(
            where("name", "John"),
            where("surname", "Doe"),
            sort("age")
        );
        expect(pipeline).toBeDefined();
    });

    it('правильный порядок: where -> groupBy -> having', () => {
        const pipeline = query<User>(
            where("surname", "Doe"),
            groupBy("city"),
            having<User>((group) => group.items.length > 1)
        );
        expect(pipeline).toBeDefined();
    });

    it('правильный порядок: groupBy -> having -> sort', () => {
        const pipeline = query<User>(
            groupBy("city"),
            having<User>((group) => group.items.length > 1),
            sort("key")
        );
        expect(pipeline).toBeDefined();
    });

    it('правильный порядок: where -> groupBy -> having -> sort', () => {
        const pipeline = query<User>(
            where("surname", "Doe"),
            groupBy("city"),
            having<User>((group) => group.items.length > 1),
            sort("key")
        );
        expect(pipeline).toBeDefined();
    });
});

describe('логика', () => {
    it('фильтрация и сортировка', () => {
        const pipeline = query<User>(
            where("name", "John"),
            where("surname", "Doe"),
            sort("age")
        );
        
        const result = pipeline(users);
        
        expect(result).toEqual([
            { id: 2, name: "John", surname: "Doe", age: 33, city: "NY" },
            { id: 1, name: "John", surname: "Doe", age: 34, city: "NY" },
            { id: 3, name: "John", surname: "Doe", age: 35, city: "LA" }
        ]);
    });

    it('группировка и фильтр по группам', () => {
        const pipeline = query<User>(
            groupBy("city"),
            having<User>((group) => group.items.length > 1)
        );
        
        const result = pipeline(users);
        
        expect(result).toHaveLength(2);
        expect(result[0].key).toBe("NY");
        expect(result[0].items).toHaveLength(2);
        expect(result[1].key).toBe("LA");
        expect(result[1].items).toHaveLength(2);
    });
});