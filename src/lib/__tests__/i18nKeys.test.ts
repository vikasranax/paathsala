import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { translations } from '../i18n';
import { extraEn, extraHi } from '../i18nExtra';
import { moreEn, moreHi } from '../i18nMore';
import { artEn, artHi } from '../i18nArt';

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name !== '__tests__' && name !== 'node_modules') sourceFiles(path, out);
    } else if (/\.(ts|tsx)$/.test(name)) out.push(path);
  }
  return out;
}

describe('translations', () => {
  it("every key used as t('key') exists in English", () => {
    const missing: string[] = [];
    for (const file of sourceFiles('src')) {
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(/\bt\('([A-Za-z0-9_]+)'/g)) {
        if (!(m[1] in translations.en)) missing.push(`${file}: ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('English and Hindi (the reviewed languages) have the same keys', () => {
    const enKeys = Object.keys(translations.en);
    expect(enKeys.filter((k) => !(k in translations.hi))).toEqual([]);
    expect(Object.keys(translations.hi).filter((k) => !(k in translations.en))).toEqual([]);
  });

  it('the extra English and Hindi words match, with the same {placeholders}', () => {
    const en = { ...extraEn, ...moreEn, ...artEn };
    const hi = { ...extraHi, ...moreHi, ...artHi };
    expect(Object.keys(en).sort()).toEqual(Object.keys(hi).sort());
    const holes = (s: string) => (s.match(/\{[a-z]+\}/g) ?? []).sort().join(',');
    for (const key of Object.keys(en)) expect(holes(hi[key]), key).toBe(holes(en[key]));
  });
});
