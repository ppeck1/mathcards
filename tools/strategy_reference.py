"""Independent outcome enumeration and synchronous strategy-trace reference.

Finite decimal input readings become Fractions. The runtime uses direct
floating-point expressions; this oracle separately enumerates weighted outcomes
and chooses both repeated-game actions from immutable completed prefixes.
"""
from fractions import Fraction
import math

MIXED_FIELDS = {'p', 'q', 'left', 'right'}
REPEATED_FIELDS = {'strategyA', 'strategyB', 'rounds', 'discount', 'mistakeAt'}
STRATEGIES = {'cooperate', 'defect', 'tit-for-tat', 'grim-trigger'}


def _number(value, low, high, whole=False):
    return type(value) in (int, float) and math.isfinite(value) and low <= value <= high and (not whole or value == int(value))


def _fraction(value):
    return Fraction(str(value))


def _label(value):
    return str(value.numerator) if value.denominator == 1 else f'{value.numerator}/{value.denominator}'


def _mixed(p):
    a, b = _fraction(p['p']), _fraction(p['q'])
    left, right = _fraction(p['left']), _fraction(p['right'])
    probabilities = ((a*b, a*(1-b)), ((1-a)*b, (1-a)*(1-b)))
    payoff = ((Fraction(0), left), (right, Fraction(0)))
    value = sum(probabilities[i][j]*payoff[i][j] for i in range(2) for j in range(2))
    row_values = [sum((b, 1-b)[j]*payoff[i][j] for j in range(2)) for i in range(2)]
    column_values = [sum((a, 1-a)[i]*payoff[i][j] for i in range(2)) for j in range(2)]
    equilibrium_p, equilibrium_q, game_value = right/(left+right), left/(left+right), left*right/(left+right)
    result = {'status': 'valid', 'output': float(value), 'outputFraction': _label(value),
              'expectedA': float(value), 'expectedB': -float(value),
              'aLeft': float(row_values[0]), 'aRight': float(row_values[1]),
              'bLeft': float(column_values[0]), 'bRight': float(column_values[1]),
              'equilibriumP': float(equilibrium_p), 'equilibriumQ': float(equilibrium_q),
              'equilibriumPFraction': _label(equilibrium_p), 'equilibriumQFraction': _label(equilibrium_q),
              'gameValue': float(game_value), 'gameValueFraction': _label(game_value),
              'worstCase': float(min(column_values)), 'regretA': float(max(row_values)-value),
              'regretB': float(value-min(column_values)),
              'dualityGap': float(max(row_values)-min(column_values))}
    for i, row in enumerate(('L', 'R')):
        for j, column in enumerate(('L', 'R')):
            result['w'+row+column] = float(probabilities[i][j])
            result['c'+row+column] = float(probabilities[i][j]*payoff[i][j])
    return result


def _decision(rule, opponent):
    if rule == 'cooperate':
        return 'C'
    if rule == 'defect':
        return 'D'
    if not opponent:
        return 'C'
    if rule == 'tit-for-tat':
        return opponent[-1]
    return 'D' if any(action == 'D' for action in opponent) else 'C'


def _repeated(p):
    a_past, b_past, history = (), (), []
    a_total = b_total = Fraction(0)
    raw_a = raw_b = 0
    discount = _fraction(p['discount'])
    payoff = {('C', 'C'): (3, 3), ('C', 'D'): (0, 5), ('D', 'C'): (5, 0), ('D', 'D'): (1, 1)}
    weights = []
    for turn in range(1, int(p['rounds'])+1):
        intended = (_decision(p['strategyA'], b_past), _decision(p['strategyB'], a_past))
        mistake = turn == p['mistakeAt']
        actual = (('D' if intended[0] == 'C' else 'C') if mistake else intended[0], intended[1])
        u_a, u_b = payoff[actual]
        weight = discount**(turn-1)
        weights.append(weight)
        a_total += weight*u_a
        b_total += weight*u_b
        raw_a += u_a
        raw_b += u_b
        history.append({'round': turn, 'intendedA': intended[0], 'intendedB': intended[1],
                        'actionA': actual[0], 'actionB': actual[1], 'payoffA': u_a, 'payoffB': u_b,
                        'weight': float(weight), 'weightedA': float(weight*u_a), 'weightedB': float(weight*u_b),
                        'totalA': float(a_total), 'totalB': float(b_total), 'mistake': mistake})
        a_past += (actual[0],)
        b_past += (actual[1],)
    last = history[-1]
    return {'status': 'valid', 'output': float(a_total), 'outputFraction': _label(a_total),
            'discountedA': float(a_total), 'discountedB': float(b_total), 'rawA': raw_a, 'rawB': raw_b,
            'cooperationA': a_past.count('C')/p['rounds'], 'cooperationB': b_past.count('C')/p['rounds'],
            'weightSum': float(sum(weights)), 'lastActionA': last['actionA'], 'lastActionB': last['actionB'],
            'lastPayoffA': last['payoffA'], 'lastPayoffB': last['payoffB'], 'lastWeight': last['weight'],
            'lastWeightedA': last['weightedA'], 'lastWeightedB': last['weightedB'], 'history': history}


def compute(model, p):
    mixed = model in ('mixed-strategies', 'mixed-strategies-visual-model')
    repeated = model in ('repeated-games', 'repeated-games-visual-model')
    if not mixed and not repeated:
        return NotImplemented
    if not isinstance(p, dict):
        return {'status': 'invalid_parameters'}
    if mixed:
        if set(p) != MIXED_FIELDS or not all(_number(p[key], 0, 1) for key in ('p', 'q')) or not all(_number(p[key], 0.5, 4) for key in ('left', 'right')):
            return {'status': 'invalid_parameters'}
        return _mixed(p)
    if set(p) != REPEATED_FIELDS or any(type(p[key]) is not str or p[key] not in STRATEGIES for key in ('strategyA', 'strategyB')) or not _number(p['rounds'], 1, 24, True) or not _number(p['discount'], 0, 0.95) or not _number(p['mistakeAt'], 0, 24, True):
        return {'status': 'invalid_parameters'}
    return _repeated(p)
