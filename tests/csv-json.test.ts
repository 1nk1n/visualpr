import { describe, it, expect, vi } from 'vitest';
import { csvToJSON, formatCSVFileToJSONFile } from '../src/csv-json';
import { readFile, writeFile } from 'node:fs/promises';

vi.mock('node:fs/promises', () => ({
    readFile: vi.fn(),
    writeFile: vi.fn()
}));

describe('csvToJSON', () => {
    it('преобразует CSV в массив объектов', () => {
        const csvData = ['name;age', 'John;25', 'Jane;30'];
        const result = csvToJSON(csvData, ';');
        
        expect(result).toEqual([
            { name: 'John', age: 25 },
            { name: 'Jane', age: 30 }
        ]);
    });

    it('обрабатывает разные разделители', () => {
        const csvData = ['name,age', 'John,25'];
        const result = csvToJSON(csvData, ',');
        
        expect(result).toEqual([{ name: 'John', age: 25 }]);
    });

    it('выбрасывает ошибку при пустом массиве', () => {
        expect(() => csvToJSON([], ';')).toThrow('Входной массив не может быть пустым');
    });

    it('выбрасывает ошибку при несовпадении столбцов', () => {
        const csvData = ['name;age', 'John'];
        expect(() => csvToJSON(csvData, ';')).toThrow('Строка 2 содержит 1 столбцов, ожидается 2');
    });

    it('выбрасывает ошибку если нет данных', () => {
        const csvData = ['name;age'];
        expect(() => csvToJSON(csvData, ';')).toThrow('CSV должен содержать заголовки и хотя бы одну строку данных');
    });
});