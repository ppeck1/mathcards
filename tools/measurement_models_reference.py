"""Independent exact rational references for the three measurement models.

Input/precision checks describe the display's finite binary contract. Rational
arithmetic below derives quantities independently of the JavaScript formulas.
No probability distribution, sampled coverage or external verification is used.
"""
from fractions import Fraction
import math

DEFAULTS = {
    'dimensional-analysis': {'sideCm': 150},
    'measurement-error': {'reference': 2, 'reading': 2.2},
    'uncertainty-propagation': {'length': 2, 'width': 1.5, 'uL': .2, 'uW': .1},
}
BOUNDS = {
    'dimensional-analysis': {'sideCm': (0, 300)},
    'measurement-error': {'reference': (0, 5), 'reading': (0, 5)},
    'uncertainty-propagation': {'length': (1, 4), 'width': (1, 3), 'uL': (0, .5), 'uW': (0, .5)},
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
        if type(value) not in (int, float) or not math.isfinite(value) or not lo <= value <= hi:
            return {'status': 'invalid_parameters'}
    q = {key: Fraction(str(value)) for key, value in p.items()}
    if slug == 'dimensional-analysis':
        side = q['sideCm'] / 100
        cm_area = q['sideCm'] ** 2
        area = cm_area / 10000
        if p['sideCm'] and any(float(v) < 2**-1022 for v in (side, cm_area, area)):
            return {'status': 'precision_failure'}
        return {'status': 'valid', 'output': float(area), 'sideM': float(side),
                'areaCm2': float(cm_area), 'areaM2': float(area),
                'wrongArea': float(cm_area / 100), 'conversionFactor': 100, 'areaFactor': 10000}
    if slug == 'measurement-error':
        error = q['reading'] - q['reference']
        relative = None
        state = 'undefined at zero reference'
        if q['reference']:
            try:
                relative = float(error / q['reference'])
            except OverflowError:
                relative = None
            if relative is not None and not math.isfinite(relative):
                relative = None
            state = 'defined' if relative is not None else 'not representable'
        return {'status': 'valid', 'output': float(error), 'signedError': float(error),
                'absoluteError': float(abs(error)), 'errorCm': float(100 * error),
                'relativeError': relative, 'relativeStatus': state}
    for value, bound in [('length', 'uL'), ('width', 'uW')]:
        if p[bound] and (p[value] - p[bound] == p[value] or p[value] + p[bound] == p[value]):
            return {'status': 'precision_failure'}
    low_l, high_l = q['length'] - q['uL'], q['length'] + q['uL']
    low_w, high_w = q['width'] - q['uW'], q['width'] + q['uW']
    # Explicitly enumerate the four attainable Cartesian-product corner areas.
    corners = [length * width for length in (low_l, high_l) for width in (low_w, high_w)]
    low, high = min(corners), max(corners)
    span = high - low
    if span and float(high) == float(low):
        return {'status': 'precision_failure'}
    nominal = q['length'] * q['width']
    values = {'lowLength': low_l, 'highLength': high_l, 'lowWidth': low_w,
              'highWidth': high_w, 'minimumArea': low, 'maximumArea': high,
              'nominalArea': nominal, 'lengthContribution': 2*q['width']*q['uL'],
              'widthContribution': 2*q['length']*q['uW'], 'midpoint': (low+high)/2,
              'midpointShift': (low+high)/2-nominal, 'output': span}
    return {'status': 'valid', **{key: float(value) for key, value in values.items()}}
