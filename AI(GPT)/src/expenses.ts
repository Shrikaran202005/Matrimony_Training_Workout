import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
}

const dataFile = resolve(process.cwd(), "expenses.json");

export function parseAmount(input: string): number {
  if (!/^\d+(?:\.\d{1,2})?$/.test(input)) {
    throw new Error("Amount must be a positive number with at most two decimal places.");
  }

  const amount = Number(input);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }
  if (!Number.isSafeInteger(Math.round(amount * 100))) {
    throw new Error("Amount is too large to store accurately.");
  }

  return amount;
}

async function readExpenses(): Promise<Expense[]> {
  let content: string;
  try {
    content = await readFile(dataFile, "utf8");
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") return [];
    throw error;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("expenses.json contains invalid JSON. Fix or remove the file and try again.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isExpense)) {
    throw new Error("expenses.json has an invalid format. Expected an array of expenses.");
  }

  return parsed;
}

async function writeExpenses(expenses: Expense[]): Promise<void> {
  await writeFile(dataFile, `${JSON.stringify(expenses, null, 2)}\n`, "utf8");
}

export async function listExpenses(): Promise<Expense[]> {
  return readExpenses();
}

export async function addExpense(
  amount: number,
  category: string,
  description: string,
): Promise<Expense> {
  const expenses = await readExpenses();
  const expense: Expense = { id: randomUUID(), amount, category, description };
  expenses.push(expense);
  await writeExpenses(expenses);
  return expense;
}

export async function deleteExpense(id: string): Promise<boolean> {
  const expenses = await readExpenses();
  const remaining = expenses.filter((expense) => expense.id !== id);
  if (remaining.length === expenses.length) return false;
  await writeExpenses(remaining);
  return true;
}

export function summarizeExpenses(expenses: Expense[]): Map<string, number> {
  const centsByCategory = new Map<string, number>();
  for (const expense of expenses) {
    const cents = Math.round(expense.amount * 100);
    centsByCategory.set(
      expense.category,
      (centsByCategory.get(expense.category) ?? 0) + cents,
    );
  }

  return new Map([...centsByCategory].map(([category, cents]) => [category, cents / 100]));
}

function isExpense(value: unknown): value is Expense {
  if (typeof value !== "object" || value === null) return false;
  const expense = value as Record<string, unknown>;
  return (
    typeof expense.id === "string" &&
    typeof expense.amount === "number" &&
    Number.isFinite(expense.amount) &&
    expense.amount > 0 &&
    Number.isSafeInteger(Math.round(expense.amount * 100)) &&
    typeof expense.category === "string" &&
    typeof expense.description === "string"
  );
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error;
}
