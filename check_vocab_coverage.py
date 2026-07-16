#!/usr/bin/env python3
"""
check_vocab_coverage.py — heuristic self-check for the "New Content Procedure"
step 6 (AGENT.md). Run this against a lesson file BEFORE marking it done, so
missing translations are caught while building the lesson instead of needing
a retroactive site-wide audit later.

It extracts every distinct Portuguese word (>=3 letters) that appears
ANYWHERE in the lesson's visible text — vocab section, exercise options,
clue text, plain example sentences, dialogue, correction exercises, AND
UI/instruction text (hints, `.ex-instructions` directions, button labels
like "Verificar"/"Recomeçar", placeholders) — and reports which ones have
NO exact-match `pt` entry (single word, case-insensitive) anywhere in
vocab-data.json. The popup is global and doesn't distinguish UI chrome
from lesson content, so all of these count.

This is a heuristic, not a perfect content/filler classifier:
  - It will still list common grammar words (de, que, para, com, ...) —
    a built-in stopword list filters the most obvious ones, but skim the
    output yourself and ignore genuine filler words.
  - It only checks single words. Multi-word phrases used in exercises
    (e.g. "dores de garganta") won't be flagged here even if missing —
    spot-check phrase-like exercise clues manually too.
  - A word being "missing" from this report doesn't always mean it needs
    an entry (e.g. proper nouns, numbers already spelled out elsewhere) —
    use judgement, but when in doubt, add it. Extra vocab entries are cheap;
    missing ones are what causes the "no translation" bug.

Usage:
    python3 check_vocab_coverage.py lesson-42-example.html
    python3 check_vocab_coverage.py lesson-42-example.html --top 60
"""
import json
import re
import sys
from collections import Counter
from html.parser import HTMLParser

VOCAB_JSON = 'vocab-data.json'

STOPWORDS = {
    'o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das',
    'em', 'no', 'na', 'nos', 'nas', 'num', 'numa', 'para', 'por', 'pelo', 'pela',
    'com', 'sem', 'sobre', 'entre', 'até', 'após', 'ante', 'perante', 'desde',
    'e', 'ou', 'mas', 'que', 'se', 'como', 'quando', 'porque', 'pois',
    'eu', 'tu', 'ele', 'ela', 'nós', 'vós', 'eles', 'elas', 'você', 'vocês',
    'me', 'te', 'lhe', 'nos', 'vos', 'lhes', 'meu', 'minha', 'meus', 'minhas',
    'teu', 'tua', 'teus', 'tuas', 'seu', 'sua', 'seus', 'suas', 'nosso', 'nossa',
    'este', 'esta', 'isto', 'esse', 'essa', 'isso', 'aquele', 'aquela', 'aquilo',
    'este', 'estes', 'estas', 'esses', 'essas', 'aqueles', 'aquelas',
    'não', 'sim', 'já', 'só', 'também', 'ainda', 'mais', 'menos', 'muito', 'muita',
    'é', 'são', 'foi', 'foram', 'era', 'eram', 'ser', 'estar', 'está', 'estão',
    'tem', 'têm', 'ter', 'há', 'the', 'and', 'a', 'to', 'of', 'in',
}


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text_parts = []
        self.skip_depth = 0
        self.skip_tags = {'script', 'style'}
        self.cur_skip_tag = None

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip_depth += 1

    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip_depth > 0:
            self.skip_depth -= 1

    def handle_data(self, data):
        if self.skip_depth == 0:
            self.text_parts.append(data)


def extract_words(html):
    parser = TextExtractor()
    parser.feed(html)
    text = ' '.join(parser.text_parts)
    # Portuguese letters incl. accents; words of 3+ letters
    words = re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿ]{3,}", text)
    return [w.lower() for w in words]


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    lesson_file = sys.argv[1]
    top_n = 200
    if '--top' in sys.argv:
        top_n = int(sys.argv[sys.argv.index('--top') + 1])

    with open(lesson_file, encoding='utf-8') as f:
        html = f.read()

    with open(VOCAB_JSON, encoding='utf-8') as f:
        vocab = json.load(f)

    vocab_keys = set()
    for e in vocab:
        vocab_keys.add(e['pt'].strip().lower())
        # also index individual words inside multi-word / dictionary-style entries
        for w in re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿ]{3,}", e['pt']):
            vocab_keys.add(w.lower())

    words = extract_words(html)
    counts = Counter(w for w in words if w not in STOPWORDS)

    missing = [(w, c) for w, c in counts.items() if w not in vocab_keys]
    missing.sort(key=lambda x: -x[1])

    print(f"Scanned {lesson_file}: {len(counts)} distinct candidate content words, "
          f"{len(missing)} with no single-word match in {VOCAB_JSON}.\n")
    print("Candidates likely missing a vocab-data.json entry (word: occurrences):")
    for w, c in missing[:top_n]:
        print(f"  {w}: {c}")
    print("\nReminder: this is a heuristic. Ignore genuine filler words, proper nouns,\n"
          "and anything already covered by a multi-word phrase entry. For anything\n"
          "real, add a vocab-data.json entry using the EXACT bare string shown on the\n"
          "page, then re-run this script and `python3 build-data.py` to confirm.")


if __name__ == '__main__':
    main()
