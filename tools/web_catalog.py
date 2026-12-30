"""Keep discovery, comparisons and the first lesson of each path ready at startup."""
from __future__ import annotations

import hashlib
import json
import re


STARTERS = frozenset({'ratio-scale', 'function', 'triangle-measurement',
                      'probability-distribution', 'vector', 'set'})
PACK_COUNT = 20
# Workbench reads the remaining definition fields before a lesson is opened.
SEARCH_DEFINITION_FIELDS = ('domain_notes', 'proof_status', 'source_refs')


def _parse_expression(value, *, external=False):
    # Preserve the original JSON, including -0.0, inside an inert JSON.parse
    # expression valid in both external and inline classic scripts.
    payload = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    quoted = json.dumps(payload, ensure_ascii=False)
    if external:
        # External MathML need not expand every angle bracket to six bytes.
        quoted = re.sub(r'<(?=/script)', r'\\u003c', quoted, flags=re.IGNORECASE)
    else:
        quoted = quoted.replace('&', '\\u0026').replace('<', '\\u003c').replace('>', '\\u003e')
    quoted = quoted.replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
    return 'JSON.parse(' + quoted + ')'


def catalog_script(catalog):
    return '/* Generated from content/. Do not edit. */\nglobalThis.AtlasCatalog = ' + _parse_expression(catalog) + ';\n'


def compact_formulas(raw: bytes, catalog: dict) -> bytes:
    """Share compiled headline MathML with the expression table on the web."""
    assignment = 'globalThis.AtlasFormulaData = '
    _, marker, payload = raw.decode('utf-8').partition(assignment)
    if not marker or not payload.rstrip().endswith(';'):
        raise ValueError('Expected a generated formula assignment.')
    data = json.loads(payload.rstrip()[:-1])
    if (not isinstance(data, dict) or data.get('formatVersion') != 1
            or not isinstance(data.get('byExpression'), dict)
            or not isinstance(data.get('bySlug'), dict)):
        raise ValueError('Unsupported formula data format.')
    headlines = data.pop('bySlug')
    cards = catalog['cards']
    if set(headlines) != {card['slug'] for card in cards}:
        raise ValueError('Formula headlines do not match the catalog.')
    for card in cards:
        tex = card['definition']['formal_latex']
        markup = data['byExpression'].get(tex)
        if not isinstance(markup, str) or markup != headlines[card['slug']]:
            raise ValueError('Formula lookup mismatch for ' + card['slug'])
    script = assignment + _parse_expression(data, external=True) + ';\n' + (
        '{ const data = globalThis.AtlasFormulaData;\n'
        '  data.bySlug = Object.fromEntries(globalThis.AtlasCatalog.cards.map(\n'
        '    card => [card.slug, data.byExpression[card.definition.formal_latex]])); }\n')
    return script.encode('utf-8')


def _select(record, fields):
    return {key: record[key] for key in fields if key in record}


def _summary(card, pack):
    """Keep discovery, example navigation and comparison metadata available."""
    compact = _select(card, ('id', 'slug', 'title', 'revision', 'aliases', 'meaning', 'purpose',
                             'source_refs', 'publication_status', 'branches', 'expressive_job',
                             'prerequisites', 'connections'))
    if 'definition' in card:
        compact['definition'] = {key: value for key, value in card['definition'].items()
                                 if key not in SEARCH_DEFINITION_FIELDS}
    compact['webPack'] = pack
    compact['review'] = _select(card['review'], ('mathematics',))
    compact['history'] = _select(card['history'], ('reader_text',))
    compact['examples'] = [_select(example, ('id',)) for example in card['examples']]
    compact['interactive'] = _select(card['interactive'], (
        'mode', 'model_id', 'model_revision', 'expression_id', 'expression_variants',
        'renderer_id', 'renderer_version', 'numeric_tolerance', 'limits'))
    return compact


def search_details(catalog):
    """Ship searchable lesson text with the reference every query already loads."""
    details = {
        card['slug']: {
            'definitionExtras': _select(card.get('definition', {}), SEARCH_DEFINITION_FIELDS),
            'grammar': _select(card['grammar'], ('symbols',)),
            'examples': [_select(example, ('title', 'setting', 'interpretation'))
                         for example in card['examples']]
        }
        for card in catalog['cards'] if card['slug'] not in STARTERS
    }
    return ('globalThis.AtlasWebData.installSearch(' +
            _parse_expression(details, external=True) + ');\n').encode('utf-8')


def split_catalog(catalog):
    """Project a web catalog without mutating the full canonical cards.

    Stable slug buckets keep adding a new card from reshuffling other packs.
    Every deferred lesson is a complete card, including its exportable source.
    """
    summaries, groups = [], {}
    for card in catalog['cards']:
        slug = card['slug']
        if slug in STARTERS:
            summaries.append(card)
            continue
        number = int.from_bytes(hashlib.sha256(slug.encode('utf-8')).digest()[:4], 'big') % PACK_COUNT
        key = f'lessons-{number:02d}'
        groups.setdefault(key, []).append(card)
        summaries.append(_summary(card, key))
    packs = {}
    for key, cards in sorted(groups.items()):
        script = f"globalThis.AtlasWebData.install('{key}', {_parse_expression(cards)});\n"
        packs[key] = (key + '.js', script.encode('utf-8'))
    return catalog_script({**catalog, 'cards': summaries}).encode('utf-8'), packs
