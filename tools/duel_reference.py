"""Independent global-A minimax reference for the finite one-sponge duel.

The runtime uses mover-relative max recurrences. This reference instead keeps
A's probability at every node: maximize on A's turn and minimize on B's turn.
Decimal input readings become exact fractions. Seeded outcomes do not alter
the counterfactual optimal value.
"""
from fractions import Fraction
import math
import re

FIELDS = {'rA', 'rB', 'start', 'first', 'seed', 'cursor', 'shot'}


def _valid(p):
    if not isinstance(p, dict) or set(p) != FIELDS:
        return False
    for key in ('rA', 'rB'):
        value = p[key]
        if type(value) not in (int, float) or not math.isfinite(value) or not 1 <= value <= 12:
            return False
    for key, low, high in (('start', 0, 12), ('seed', 1, 65535), ('cursor', 0, 13)):
        value = p[key]
        if type(value) not in (int, float) or not math.isfinite(value) or value != int(value) or not low <= value <= high:
            return False
    if p['first'] not in ('a', 'b') or not isinstance(p['shot'], str):
        return False
    if p['shot'] == 'none':
        return p['cursor'] <= p['start']
    if not re.fullmatch(r'd(?:[0-9]|1[0-2])', p['shot']):
        return False
    gap = int(p['shot'][1:])
    return gap <= p['start'] and p['cursor'] <= p['start'] - gap + 1


def _sample(seed):
    word = int(seed) ^ 0x9e3779b9
    word = ((word ^ (word >> 16)) * 0x85ebca6b) & 0xffffffff
    word = ((word ^ (word >> 13)) * 0xc2b2ae35) & 0xffffffff
    return (word ^ (word >> 16)) & 0xffffffff


def _label(value):
    return str(value.numerator) if value.denominator == 1 else f'{value.numerator}/{value.denominator}'


def compute(model, p):
    if model not in ('sponge-duel', 'sponge-duel-visual-model'):
        return NotImplemented
    if not _valid(p):
        return {'status': 'invalid_parameters'}
    reach = {who: Fraction(str(p[key])) for who, key in (('a', 'rA'), ('b', 'rB'))}
    hit = {who: [reach[who] / (reach[who]+distance) for distance in range(13)] for who in ('a', 'b')}
    a_value = {'a': [Fraction(1)], 'b': [Fraction(0)]}
    for distance in range(1, 13):
        a_value['a'].append(max(hit['a'][distance], a_value['b'][distance-1]))
        a_value['b'].append(min(1-hit['b'][distance], a_value['a'][distance-1]))
    table = {'a': [], 'b': []}
    for who in ('a', 'b'):
        for distance in range(13):
            shoot = hit[who][distance]
            wait = None if distance == 0 else (a_value['b'][distance-1] if who == 'a' else 1-a_value['a'][distance-1])
            own_value = a_value['a'][distance] if who == 'a' else 1-a_value['b'][distance]
            table[who].append({'gap': distance, 'turn': who, 'throwValue': float(shoot),
                              'stepValue': None if wait is None else float(wait),
                              'moveValue': float(own_value), 'value': float(own_value),
                              'bestAction': 'throw' if wait is None or shoot >= wait else 'step',
                              'bothOptimal': wait == shoot, 'throwFraction': _label(shoot),
                              'stepFraction': None if wait is None else _label(wait),
                              'moveFraction': _label(own_value), 'valueFraction': _label(own_value)})
    recorded = p['shot'] != 'none'
    throw_cursor = int(p['start'])-int(p['shot'][1:]) if recorded else None
    end = throw_cursor+1 if recorded else None
    terminal = recorded and p['cursor'] == end
    steps = min(int(p['cursor']), throw_cursor) if recorded else int(p['cursor'])
    gap = int(p['start'])-steps
    turn = p['first'] if steps % 2 == 0 else ('b' if p['first'] == 'a' else 'a')
    row = table[turn][gap]
    value = a_value[turn][gap]
    a_steps = (steps+1)//2 if p['first'] == 'a' else steps//2
    outcome = {'winner': None, 'hit': None, 'draw': None, 'drawInteger': None}
    if terminal:
        draw = _sample(p['seed'])
        probability = hit[turn][gap]
        success = draw * probability.denominator < probability.numerator * 2**32
        outcome = {'winner': turn if success else ('b' if turn == 'a' else 'a'),
                   'hit': success, 'drawInteger': draw, 'draw': draw / 2**32}
    forecast_turn, forecast_gap = turn, gap
    while table[forecast_turn][forecast_gap]['bestAction'] == 'step':
        forecast_turn = 'b' if forecast_turn == 'a' else 'a'
        forecast_gap -= 1
    return {'status': 'valid', 'output': float(value), 'aWin': float(value), 'bWin': float(1-value),
            'aWinFraction': _label(value), 'bWinFraction': _label(1-value),
            'turn': turn, 'gap': gap, 'stepsTaken': steps,
            'aPosition': a_steps, 'bPosition': p['start']-(steps-a_steps),
            'throwCursor': throw_cursor, 'recordedEnd': end, 'terminal': terminal,
            'canStep': not recorded and gap > 0, 'canThrow': not recorded,
            'pA': float(hit['a'][gap]), 'pB': float(hit['b'][gap]),
            'throwValue': row['throwValue'], 'stepValue': row['stepValue'],
            'moveValue': row['moveValue'], 'bestAction': row['bestAction'],
            'bothOptimal': row['bothOptimal'], 'throwFraction': row['throwFraction'],
            'stepFraction': row['stepFraction'], 'moveFraction': row['moveFraction'],
            'bestGap': forecast_gap, 'bestThrower': forecast_turn,
            'decisionTable': table, **outcome}
