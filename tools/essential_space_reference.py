"""Independent rational and high-precision references for bounded space models."""
from decimal import Decimal, localcontext
from fractions import Fraction
import math

FIELDS = {
    'vector-space': {'a': (-2, 2), 'b': (-2, 2), 'sample': (-1, 1)},
    'path-cycle': {'prefix': (0, 4)},
    'phase-space': {'time': (0, 8), 'amplitude': (.25, 2), 'frequency': (.5, 2)},
}
CHOICES = {'vector-space': ('model', {'plane', 'polynomial'}),
           'path-cycle': ('walk', {'path', 'cycle', 'repeating', 'closed', 'invalid'})}
ROUTES = {'path': 'ABCDE', 'cycle': 'ABCDA', 'repeating': 'ABABC',
          'closed': 'ABCBA', 'invalid': 'ACBDE'}
NEIGHBORS = {'A': {'B', 'D'}, 'B': {'A', 'C'}, 'C': {'B', 'D'},
             'D': {'A', 'C', 'E'}, 'E': {'D'}}


def _sincos(angle):
    pi = Decimal('3.141592653589793238462643383279502884197169399375105820974944592307816406286')
    angle -= (angle / (2*pi)).to_integral_value() * (2*pi)
    sine, cosine = angle, Decimal(1)
    sin_term, cos_term = angle, Decimal(1)
    for k in range(1, 160):
        sin_term *= -angle*angle / Decimal((2*k)*(2*k+1))
        cos_term *= -angle*angle / Decimal((2*k-1)*(2*k))
        sine += sin_term
        cosine += cos_term
        if abs(sin_term) + abs(cos_term) < Decimal('1e-70'):
            break
    return sine, cosine


def compute(model, parameters):
    slug = model.removesuffix('-visual-model')
    if slug not in FIELDS:
        return NotImplemented
    if not isinstance(parameters, dict):
        return {'status': 'invalid_parameters'}
    fields = FIELDS[slug]
    keys = set(fields) | ({CHOICES[slug][0]} if slug in CHOICES else set())
    if set(parameters) != keys:
        return {'status': 'invalid_parameters'}
    for key, (low, high) in fields.items():
        value = parameters[key]
        if type(value) not in (int, float) or not math.isfinite(value) or not low <= value <= high:
            return {'status': 'invalid_parameters'}
    if slug in CHOICES:
        key, choices = CHOICES[slug]
        if not isinstance(parameters[key], str) or parameters[key] not in choices:
            return {'status': 'invalid_parameters'}
    if slug == 'vector-space':
        a, b, z = (Fraction(str(parameters[k])) for k in ('a', 'b', 'sample'))
        # Evaluate the two basis functions directly, independently of the
        # runtime's coefficient-first evaluation order.
        result = a*(1+z) + b*(1-z)
        return {'status': 'valid', 'constant': float(a+b), 'linear': float(a-b),
                'output': float(result), 'valueAtSample': float(result)}
    if slug == 'path-cycle':
        n = parameters['prefix']
        if int(n) != n:
            return {'status': 'invalid_parameters'}
        route = ROUTES[parameters['walk']]
        if any(b not in NEIGHBORS[a] for a, b in zip(route, route[1:])):
            return {'status': 'invalid_parameters'}
        prefix = route[:int(n)+1]
        links = [frozenset((a, b)) for a, b in zip(prefix, prefix[1:])]
        closed = n > 0 and prefix[0] == prefix[-1]
        cycle = closed and n >= 3 and len(set(prefix[:-1])) == n
        return {'status': 'valid', 'output': len(set(prefix)), 'uniqueVertices': len(set(prefix)),
                'edgeCount': n, 'distinctEdges': len(set(links)),
                'repeatedEdges': n-len(set(links)), 'closed': closed,
                'simplePath': len(set(prefix)) == len(prefix), 'simpleCycle': cycle}
    with localcontext() as context:
        context.prec = 75
        t, amplitude, omega = (Decimal(str(parameters[k])) for k in ('time', 'amplitude', 'frequency'))
        sine, cosine = _sincos(omega*t)
        position, velocity = amplitude*cosine, -amplitude*omega*sine
        ds, dc = _sincos(omega / 4)
        return {'status': 'valid', 'output': float(position), 'position': float(position),
                'velocity': float(velocity), 'acceleration': float(-omega*omega*position),
                'futurePosition': float(position*dc+velocity/omega*ds),
                'oppositeFuture': float(position*dc-velocity/omega*ds),
                'ellipseInvariant': 1.0}
