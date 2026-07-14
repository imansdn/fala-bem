#!/usr/bin/env python3
"""
build-data.py — regenerates the auto-generated .js data files from their
JSON/JS sources of truth, and validates them for common drift bugs.

Sources of truth:
  - vocab-data.json   -> regenerates vocab-data.js
  - lessons-data.js   -> regenerates lessons.json

Run this any time you edit vocab-data.json or lessons-data.js, BEFORE
committing. It also bumps sw.js CACHE_VERSION automatically so a PWA
cache refresh isn't forgotten.

Usage:
    python3 build-data.py            # regenerate + validate + bump cache version
    python3 build-data.py --check    # validate only, don't write anything
"""
import json
import re
import sys

VOCAB_JSON = 'vocab-data.json'
VOCAB_JS = 'vocab-data.js'
LESSONS_JS = 'lessons-data.js'
LESSONS_JSON = 'lessons.json'
SW_JS = 'sw.js'


def load_vocab():
    with open(VOCAB_JSON, encoding='utf-8') as f:
        return json.load(f)


def load_lessons_data():
    content = open(LESSONS_JS, encoding='utf-8').read()
    return json.loads(content.split('var LESSONS_DATA = ', 1)[1].rsplit(';', 1)[0])


def validate_vocab(data):
    errors = []
    seen = {}
    for i, entry in enumerate(data):
        pt = entry.get('pt')
        en = entry.get('en')
        if not pt:
            errors.append(f'entry {i}: missing pt')
        if not en:
            errors.append(f'entry {i}: "{pt}" missing en translation')
        for j, s in enumerate(entry.get('sentences', [])):
            if not s.get('en'):
                errors.append(f'entry {i} ("{pt}") sentence {j}: missing en translation')
        if pt in seen:
            errors.append(f'entry {i}: duplicate pt "{pt}" (first seen at entry {seen[pt]}) '
                           f'— merge sentences into one entry instead of adding a duplicate')
        else:
            seen[pt] = i
    return errors


def validate_lessons(lessons_data, lessons_json):
    errors = []
    if len(lessons_data) != len(lessons_json):
        errors.append(f'lessons-data.js has {len(lessons_data)} entries but '
                       f'lessons.json has {len(lessons_json)} — out of sync')
    nums_data = [l.get('num') for l in lessons_data]
    if nums_data != sorted(nums_data):
        errors.append('lessons-data.js entries are not in ascending num order')
    return errors


def write_vocab_js(data):
    body = json.dumps(data, ensure_ascii=False, indent=2)
    out = ('/* vocab-data.js — auto-generated from vocab-data.json */\n'
           '/* Load via <script src="vocab-data.js"> — works over file:// and http:// */\n'
           'var VOCAB_DATA = ' + body + ';\n')
    with open(VOCAB_JS, 'w', encoding='utf-8') as f:
        f.write(out)


def write_lessons_json(data):
    with open(LESSONS_JSON, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')


def bump_cache_version():
    content = open(SW_JS, encoding='utf-8').read()
    m = re.search(r"CACHE_VERSION\s*=\s*'fala-bem-v(\d+)'", content)
    if not m:
        print('WARNING: could not find CACHE_VERSION in sw.js — bump it manually', file=sys.stderr)
        return
    old_num = int(m.group(1))
    new_num = old_num + 1
    new_content = content.replace(f"fala-bem-v{old_num}", f"fala-bem-v{new_num}")
    with open(SW_JS, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f'Bumped sw.js CACHE_VERSION: fala-bem-v{old_num} -> fala-bem-v{new_num}')


def main():
    check_only = '--check' in sys.argv
    no_bump = '--no-bump' in sys.argv or check_only

    vocab = load_vocab()
    lessons_data = load_lessons_data()
    lessons_json = json.load(open(LESSONS_JSON, encoding='utf-8'))

    errors = validate_vocab(vocab) + validate_lessons(lessons_data, lessons_json)
    if errors:
        print(f'Found {len(errors)} issue(s):')
        for e in errors:
            print('  -', e)
        if check_only:
            sys.exit(1)
    else:
        print('Validation passed: no missing translations, no duplicate vocab, lessons in sync.')

    if check_only:
        return

    write_vocab_js(vocab)
    print(f'Wrote {VOCAB_JS} ({len(vocab)} entries)')

    write_lessons_json(lessons_data)
    print(f'Wrote {LESSONS_JSON} ({len(lessons_data)} entries)')

    if not no_bump:
        bump_cache_version()

    if errors:
        print('\nNOTE: regenerated files despite the validation issues above — please fix them.')
        sys.exit(1)


if __name__ == '__main__':
    main()
