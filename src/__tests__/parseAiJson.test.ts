import { describe, expect, it } from 'vitest';
import { parseAiJson } from '../utils/parseAiJson.js';
describe('parseAiJson', () => { it('parses plain JSON', () => expect(parseAiJson('{"ok":true}')).toEqual({ ok: true })); it('parses fenced JSON', () => expect(parseAiJson('```json\n{"ok":true}\n```')).toEqual({ ok: true })); it('extracts JSON from a bounded response', () => expect(parseAiJson('Here: {"ok":true}')).toEqual({ ok: true })); });
