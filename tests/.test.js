import { describe, it, expect } from 'vitest';

function createUser(id, name, email, isActive = true) {
    return { id, name, email, isActive };
}

function createBook(book) {
    return book;
}

function calculateArea(shape, param) {
    if (shape == 'circle') {
        return Math.PI * param * param;
    } else {
        return param * param;
    }
}

function getStatusColor(status) {
    if (status == 'active') return 'Зеленый';
    if (status == 'inactive') return 'Красный';
    return 'Желтый';
}

function First(input, uppercase = false) {
    if (!input) return input;
    let result = input[0].toUpperCase() + input.slice(1);
    return uppercase ? result.toUpperCase() : result;
}

function Second(input, uppercase = false) {
    let result = input.trim();
    return uppercase ? result.toUpperCase() : result;
}

function getFirstElement(arr) {
    return arr[0];
}

function findById(items, id) {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === id) return items[i];
    }
    return undefined;
}

// ============= ТЕСТЫ =============
describe('Задание 1', () => {
    it('создает пользователя', () => {
        expect(createUser(1, "Богдан", "inkin.b@inbox.ru", false)).toEqual({
            id: 1,
            name: "Богдан",
            email: "inkin.b@inbox.ru",
            isActive: false
        });
    });
});

describe('Задание 2', () => {
    it('создает книгу', () => {
        expect(createBook({
            title: "48 законов власти",
            author: "Роберт Грин",
            year: 1998,
            genre: 'non-fiction'
        })).toEqual({
            title: "48 законов власти",
            author: "Роберт Грин",
            year: 1998,
            genre: 'non-fiction'
        });
    });
});

describe('Задание 3', () => {
    it('площадь круга', () => {
        expect(calculateArea('circle', 7)).toBeCloseTo(153.938, 2);
    });
    it('площадь квадрата', () => {
        expect(calculateArea('square', 3)).toBe(9);
    });
});

describe('Задание 4', () => {
    it('цвета статусов', () => {
        expect(getStatusColor('active')).toBe('Зеленый');
        expect(getStatusColor('inactive')).toBe('Красный');
        expect(getStatusColor('new')).toBe('Желтый');
    });
});

describe('Задание 5', () => {
    it('First функция', () => {
        expect(First('мир')).toBe('Мир');
        expect(First('мир', true)).toBe('МИР');
    });
    it('Second функция', () => {
        expect(Second('  мир  ')).toBe('мир');
        expect(Second('  мир  ', true)).toBe('МИР');
    });
});

describe('Задание 6', () => {
    it('первый элемент', () => {
        expect(getFirstElement([1,2,3])).toBe(1);
        expect(getFirstElement(['fox','dog'])).toBe('fox');
        expect(getFirstElement([])).toBeUndefined();
    });
});

describe('Задание 7', () => {
    const users = [
        { id: 1, name: 'Алексей' },
        { id: 2, name: 'Сергей' }
    ];
    it('поиск по id', () => {
        expect(findById(users, 2)).toEqual({ id: 2, name: 'Сергей' });
        expect(findById(users, 999)).toBeUndefined();
    });
});