import { readFile, writeFile } from 'node:fs/promises';

export function csvToJSON(input: string[], delimiter: string): object[] {
    
    if (!input || input.length === 0) {
        throw new Error('Входной массив не может быть пустым');
    }

    if (input.length < 2) {
        throw new Error('CSV должен содержать заголовки и хотя бы одну строку данных');
    }

    const headers = input[0].split(delimiter);
    
    if (headers.length === 0) {
        throw new Error('Заголовки не найдены');
    }

    const result: object[] = [];

    // Обрабатываем строки данных
    for (let i = 1; i < input.length; i++) {
        const values = input[i].split(delimiter);
        
        if (values.length !== headers.length) {
            throw new Error(`Строка ${i + 1} содержит ${values.length} столбцов, ожидается ${headers.length}`);
        }

        const obj: { [key: string]: any } = {};
        
        for (let j = 0; j < headers.length; j++) {
            let value: any = values[j];
            if (!isNaN(Number(value)) && value !== '') {
                value = Number(value);
            }
            obj[headers[j]] = value;
        }
        
        result.push(obj);
    }

    return result;
}

export async function formatCSVFileToJSONFile(
    input: string, 
    output: string, 
    delimiter: string
): Promise<void> {
    try {
        const content = await readFile(input, 'utf-8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        const jsonData = csvToJSON(lines, delimiter);
        await writeFile(output, JSON.stringify(jsonData, null, 2), 'utf-8');
    } catch (error) {
        throw new Error(`Ошибка обработки CSV файла: ${error.message}`);
    }
}