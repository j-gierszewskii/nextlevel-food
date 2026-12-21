import fs from 'node:fs/promises';
import path from 'node:path';

const PLIK = path.join(process.cwd(), 'data', 'meals.json');

export async function getMeals() {
    const tekst = await fs.readFile(PLIK, 'utf8');
    return JSON.parse(tekst);
}