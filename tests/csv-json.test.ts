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
});