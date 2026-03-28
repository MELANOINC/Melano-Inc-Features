"use strict";

const fs = require("fs");
const path = require("path");

const pkg = path.join(__dirname, "..", "v0-melano-inc-features", "package.json");

if (!fs.existsSync(pkg)) {
  console.error(`
[v0-melano-inc-features] Falta el CRM Next.js (no hay package.json).

Si usás un worktree de Cursor, esa carpeta suele venir vacía porque el submódulo no tiene URL en .gitmodules.

Opciones:
  • En el clon principal: copiá la carpeta v0-melano-inc-features completa acá, o
  • Ejecutá: git submodule update --init --recursive (cuando el submódulo tenga URL configurada).

Puerto 3000 ocupado al hacer start: usá npm run start:3001 (o dev:3001).
`);
  process.exit(1);
}
