import fs from 'fs/promises';
import path from 'path';

export const readJsonFile = async <T>(filePath: string): Promise<T> => {
  const resolvedPath = path.resolve(filePath);
  const data = await fs.readFile(resolvedPath, 'utf-8');
  return JSON.parse(data) as T;
};

export const writeJsonFile = async <T>(filePath: string, data: T): Promise<void> => {
  const resolvedPath = path.resolve(filePath);
  await fs.writeFile(resolvedPath, JSON.stringify(data, null, 2), 'utf-8');
};