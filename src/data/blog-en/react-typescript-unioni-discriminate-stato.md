Use a TypeScript discriminated union to represent the state of a CSV import in React. Define a variant for each outcome the interface can show and use a shared field, such as `status`, to distinguish them. When the state is `success`, the imported row count is required. When it is `error`, a message is required. The compiler can catch an incomplete state before it reaches the screen.

Three independent flags, such as `isRunning`, `isSuccess` and `hasError`, can represent eight combinations. One has success and error active at the same time. If you also store the count in a separate variable, a new attempt may temporarily show the outcome of the previous one. Decide which distinct situations you want to display and give each one only the data it needs.

## Define four variants for the import

In this example, the interface shows one import at a time. It starts idle, shows a loading message during processing, and finishes with a count or an error. The component receives the state from the caller. The code handles state representation and display text. Parsing and uploading the file are the caller’s responsibility.

~~~tsx
export type ImportState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "success"; imported: number }
  | { status: "error"; message: string };

function unhandledState(state: never): never {
  throw new Error("Unknown import state: " + JSON.stringify(state));
}

export function importLabel(state: ImportState): string {
  switch (state.status) {
    case "idle":
      return "Select a CSV file.";
    case "running":
      return "Import in progress…";
    case "success":
      return "Rows imported: " + state.imported;
    case "error":
      return state.message;
    default:
      return unhandledState(state);
  }
}

export function ImportStatus({ state }: { state: ImportState }) {
  return <p role="status">{importLabel(state)}</p>;
}
~~~

Inside the `success` branch, TypeScript narrows `state` to the variant with the `imported` field. You can read it without an additional check. If you try to read it in the `idle` branch, the compiler reports an error because that variant does not have the field. You can also derive the button state from the same information, for example by disabling it with `state.status === "running"`. This is the same idea behind [calculating a cart total during render](/blog/react-stato-derivato-carrello).

## Test an import that produces zero rows

Pass `{ status: "success", imported: 12 }` to `ImportStatus`. The expected text is “Rows imported: 12”. Repeat with `imported: 0`. The interface should show “Rows imported: 0”. In this example, zero is a valid result, such as when a CSV containing only headers is accepted. Use the discriminant to recognise success. A truthiness check on the count would treat zero as a missing result.

Now try passing `{ status: "success" }` without a count. In the React TypeScript project, run `npx tsc --noEmit` with `strict` enabled. The compiler should report that `imported` is missing. Fix the data and run the check again.

## Add a new outcome and let the compiler point to the missing branch

Add `{ status: "cancelled" }` to the union and leave the switch as it is. The next type check should fail at `unhandledState(state)`. TypeScript knows that `cancelled` can still reach this point, while the function accepts only `never`. Add an explicit branch, choose the text, and verify how the component renders that state.

The union describes the states you allow. If two attempts can overlap, you also need a rule for discarding an old response, as in the example on [asynchronous responses arriving out of order](/blog/fetch-abortcontroller-risposte-obsolete). If the count comes from an API, validate it before using it. The `number` type alone does not require a non-negative integer. Start with three checks for this interface: success with zero rows, success without a count, and a new outcome without a corresponding render branch.

## Sources

- [TypeScript Handbook — narrowing, discriminated unions and exhaustiveness checking](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
