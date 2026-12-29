import {
  addExpense,
  deleteExpense,
  listExpenses,
  parseAmount,
  summarizeExpenses,
} from "./expenses.js";

async function main(args: string[]): Promise<void> {
  const [command, ...values] = args;

  switch (command) {
    case "add": {
      if (values.length !== 3) {
        throw new Error('Usage: add <amount> <category> "<description>"');
      }

      const [amountInput, category, description] = values;
      if (!category.trim()) throw new Error("Category cannot be empty.");
      if (!description.trim()) throw new Error("Description cannot be empty.");

      const expense = await addExpense(parseAmount(amountInput), category, description);
      console.log(`Added expense ${expense.id}.`);
      break;
    }

    case "list": {
      requireNoArguments(values, "list");
      const expenses = await listExpenses();
      if (expenses.length === 0) {
        console.log("No expenses yet.");
        break;
      }

      for (const expense of expenses) {
        console.log(
          `${expense.id} | ${expense.amount.toFixed(2)} | ${expense.category} | ${expense.description}`,
        );
      }
      break;
    }

    case "summary": {
      requireNoArguments(values, "summary");
      const totals = summarizeExpenses(await listExpenses());
      if (totals.size === 0) {
        console.log("No expenses to summarize.");
        break;
      }

      for (const [category, total] of totals) {
        console.log(`${category}: ${total.toFixed(2)}`);
      }
      break;
    }

    case "delete": {
      if (values.length !== 1 || !values[0]) {
        throw new Error("Usage: delete <id>");
      }

      const deleted = await deleteExpense(values[0]);
      if (!deleted) throw new Error(`No expense found with id "${values[0]}".`);
      console.log(`Deleted expense ${values[0]}.`);
      break;
    }

    default:
      throw new Error(
        'Usage: add <amount> <category> "<description>" | list | summary | delete <id>',
      );
  }
}

function requireNoArguments(args: string[], command: string): void {
  if (args.length !== 0) throw new Error(`Usage: ${command}`);
}

main(process.argv.slice(2)).catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "An unexpected error occurred.";
  console.error(`Error: ${message}`);
  process.exitCode = 1;
});
