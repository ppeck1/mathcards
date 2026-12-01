"""Independent integer/exact-decimal fixtures for four bounded number lessons.

This verifies numerical cases, not external sources or the teaching presentation.
"""
from decimal import Decimal, localcontext
import math
from sys import float_info

sys_float_min = float_info.min

DEFAULTS = {
    'constant': {'x': 4, 'c': 6},
    'natural-number': {'count': 3, 'second': 2, 'operation': 'add'},
    'integer': {'a': 5, 'b': -3},
    'polynomial': {'a': 1, 'b': -2, 'c': 1, 'x': 2},
}
BOUNDS = {
    'constant': {'x': (0, 12), 'c': (0, 12)},
    'natural-number': {'count': (0, 10), 'second': (0, 6)},
    'integer': {'a': (-8, 8), 'b': (-8, 8)},
    'polynomial': {'a': (-2, 2), 'b': (-3, 3), 'c': (-4, 4), 'x': (-3, 3)},
}


def compute(model, parameters):
    slug = model.removesuffix('-visual-model')
    if slug not in DEFAULTS:
        return NotImplemented
    if not isinstance(parameters, dict) or not set(parameters) <= set(DEFAULTS[slug]):
        return {'status': 'invalid_parameters'}
    p = {**DEFAULTS[slug], **parameters}
    for key, (lo, hi) in BOUNDS[slug].items():
        value = p[key]
        if (type(value) not in (int, float) or not math.isfinite(value)
                or not lo <= value <= hi
                or (slug in ('natural-number', 'integer') and int(value) != value)):
            return {'status': 'invalid_parameters'}
    if slug == 'constant':
        return {'status': 'valid', 'output': p['c'] if p['c'] else 0}
    if slug == 'natural-number':
        n, m = int(p['count']), int(p['second'])
        op = p['operation']
        if op not in ('successor', 'add', 'multiply'):
            return {'status': 'invalid_parameters'}
        if op == 'successor':
            # Count the original collection followed by one new item.
            result = len(list(range(n)) + ['new'])
            label, expression = 'Successor', f'{n} + 1 = {result}'
        elif op == 'add':
            result = len(list(range(n)) + list(range(m)))
            label, expression = 'Addition', f'{n} + {m} = {result}'
        else:
            # Enumerate the Cartesian choices instead of the runtime product.
            result = sum(1 for _ in range(n) for _ in range(m))
            label, expression = 'Multiplication', f'{n} × {m} = {result}'
        return {'status': 'valid', 'output': result, 'operationLabel': label, 'rule': expression}
    if slug == 'integer':
        a, b = int(p['a']), int(p['b'])
        # Recover net displacement from the two counts of directed unit steps.
        right = max(a, 0) + max(b, 0)
        left = max(-a, 0) + max(-b, 0)
        return {'status': 'valid', 'output': right-left,
                'distance': right+left, 'cancelledPairs': min(right, left)}
    with localcontext() as ctx:
        ctx.prec = 90
        a, b, c, x = (Decimal(str(p[k])) for k in ('a', 'b', 'c', 'x'))
        square, linear = x**2, b*x
        quadratic = a*x**2
        if any(value and (float(value) == 0 or abs(float(value)) < sys_float_min)
               for value in (square, quadratic, linear)):
            return {'status': 'precision_failure'}
        degree = 2 if a else 1 if b else 0 if c else None
        kind = 'quadratic' if degree == 2 else 'linear' if degree == 1 else 'constant' if degree == 0 else 'zero polynomial'
        values = {'square': square, 'quadraticTerm': quadratic, 'linearTerm': linear,
                  'constantTerm': c, 'output': sum((quadratic, linear, c))}
        return {'status': 'valid', **{k: float(v) if v else 0 for k, v in values.items()},
                'degree': degree, 'degreeLabel': str(degree) if degree is not None else 'not defined',
                'kind': kind}
