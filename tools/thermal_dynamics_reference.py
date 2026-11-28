"""Independent rational thermal ledger and steady-wall references."""
from fractions import Fraction
import math

DEFAULTS = {
    'heat-conduction': {'deltaT': 20, 'conductivity': 2, 'area': .5, 'thickness': .2},
    'heat-engine-efficiency': {'reversibleFraction': .6, 'hotTemperature': 600, 'coldTemperature': 300, 'heatInput': 200},
}
BOUNDS = {
    'heat-conduction': {'deltaT': (0, 40), 'conductivity': (.1, 2), 'area': (.1, 1), 'thickness': (.1, 1)},
    'heat-engine-efficiency': {'reversibleFraction': (0, 1), 'hotTemperature': (400, 800), 'coldTemperature': (250, 350), 'heatInput': (100, 400)},
}


def compute(model, parameters):
    slug = model.removesuffix('-visual-model')
    if slug not in DEFAULTS:
        return NotImplemented
    if not isinstance(parameters, dict) or not set(parameters) <= set(DEFAULTS[slug]):
        return {'status': 'invalid_parameters'}
    p = {**DEFAULTS[slug], **parameters}
    if any(type(p[k]) not in (int, float) or not math.isfinite(p[k]) or not lo <= p[k] <= hi
           for k, (lo, hi) in BOUNDS[slug].items()):
        return {'status': 'invalid_parameters'}
    q = {k: Fraction(v) for k, v in p.items()}
    if slug == 'heat-conduction':
        resistance = q['thickness'] / (q['conductivity']*q['area'])
        rate = q['deltaT']/resistance
        flux = rate/q['area']
        if p['deltaT'] and (293+p['deltaT'] == 293 or float(rate) < 2**-1022 or float(flux) < 2**-1022):
            return {'status': 'precision_failure'}
        return {'status': 'valid', 'output': float(rate), 'heatRate': float(rate), 'heatFlux': float(flux),
                'thermalResistance': float(resistance), 'temperatureGradient': float(-q['deltaT']/q['thickness']),
                'coldTemperature': 293, 'hotTemperature': float(293+q['deltaT']), 'faceSide': math.sqrt(p['area'])}
    # Work follows a declared efficiency. Derive reservoir production from the
    # rejected energy ledger, rather than the runtime's simplified r formula.
    limit = 1-q['coldTemperature']/q['hotTemperature']
    eta = q['reversibleFraction']*limit
    work = eta*q['heatInput']
    cold_heat = q['heatInput']-work
    sigma = cold_heat/q['coldTemperature']-q['heatInput']/q['hotTemperature']
    if p['reversibleFraction'] and (float(eta) < 2**-1022 or float(work) < 2**-1022 or p['heatInput']-float(work) == p['heatInput']):
        return {'status': 'precision_failure'}
    return {'status': 'valid', 'output': float(work), 'work': float(work), 'rejectedHeat': float(cold_heat),
            'efficiency': float(eta), 'carnotEfficiency': float(limit), 'entropyProduction': float(sigma),
            'hotEntropyChange': float(-q['heatInput']/q['hotTemperature']),
            'coldEntropyChange': float(cold_heat/q['coldTemperature']), 'engineEntropyChange': 0}
