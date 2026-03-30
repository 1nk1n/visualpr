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

describe('formatCSVFileToJSONFile', () => {
    it('читает CSV и записывает JSON с правильными параметрами', async () => {
        const mockReadFile = readFile as any;
        mockReadFile.mockResolvedValue('name;age\nJohn;25\nJane;30');
        await formatCSVFileToJSONFile('input.csv', 'output.json', ';');
        
        // Проверяем, что writeFile вызван с правильными данными
        const mockWriteFile = writeFile as any;
        expect(mockWriteFile).toHaveBeenCalledTimes(1);
        expect(mockWriteFile).toHaveBeenCalledWith(
            'output.json',
            JSON.stringify([
                { name: 'John', age: 25 },
                { name: 'Jane', age: 30 }
            ], null, 2),
            'utf-8'
        );
    });

    it('ошибку при проблемах с чтением файла', async () => {
        const mockReadFile = readFile as any;
        mockReadFile.mockRejectedValue(new Error('Файл не найден'));
        
        await expect(formatCSVFileToJSONFile('nonexistent.csv', 'out.json', ';'))
            .rejects
            .toThrow('Ошибка обработки CSV файла: Файл не найден');
    });
});