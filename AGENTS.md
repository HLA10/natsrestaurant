# Nat's Restaurant

## Cursor Cloud specific instructions

This repository is currently a bare project scaffold. As of this writing it contains only `README.md` and `.gitignore` — there is **no application code, no `package.json`/lockfile, and no build/lint/test configuration yet**. There is nothing to build, run, or test until application code is added.

Intended stack (inferred from `.gitignore` and the configured Netlify workspace skills): a Node.js / Netlify web project (the `.gitignore` already ignores `node_modules/`, `dist/`, `build/`, `.next/`, `out/`). Toolchain available on the VM: Node `v22`, `npm`, `pnpm`, and `yarn`.

Once application code lands:
- Use the package manager that matches the committed lockfile (`pnpm-lock.yaml` → `pnpm`, `package-lock.json` → `npm`, `yarn.lock` → `yarn`); otherwise prefer `pnpm`.
- The startup update script already installs dependencies automatically when a `package.json` appears, so no manual install step is normally needed.
- Run the dev server (e.g. `netlify dev` or the framework's dev command) rather than a production build for local development.
