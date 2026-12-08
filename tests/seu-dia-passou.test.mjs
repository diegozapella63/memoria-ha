import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const appSrc = fs.readFileSync(path.join(root, "frontend/src/memoria-app.js"), "utf8");
const cssSrc = fs.readFileSync(path.join(root, "frontend/src/styles.js"), "utf8");

test("Seu dia marca horários passados mesmo sem horário ativo (cur === null)", () => {
  const sec = appSrc.slice(appSrc.indexOf("const diaShut ="), appSrc.indexOf("/** 1.51.0"));
  assert.match(sec, /const\s*\{\s*min,\s*cur\s*\}\s*=\s*this\._slot\(\)/);
  assert.match(sec, /const\s+isCur\s*=\s*!!cur\s*&&\s*cur\.min\s*===\s*g\.min/);
  assert.match(sec, /const\s+passou\s*=\s*!isCur\s*&&\s*g\.min\s*<\s*min/);
});

test("Janelas têm divisória fina separando campos fixos de campos dobráveis", () => {
  assert.match(cssSrc, /\.sheet\s+\.field:not\(\.dobravel\):has\(\+\s*\.field\.dobravel\)/);
  assert.match(cssSrc, /\.sheet\s+\.field\.dobravel\s*\+\s*\.field:not\(\.dobravel\)/);
});
