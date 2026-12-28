import { base, compose } from "@sgt-build/oxlint-config";
import { react } from "@sgt-build/oxlint-config-react";
import { defineConfig } from "oxlint";

// Keep promise-function-async and require-await consistent for functions that forward promises.
export default defineConfig(
  compose(base, react, {
    rules: { "typescript/return-await": ["error", "always"] },
  }),
);
