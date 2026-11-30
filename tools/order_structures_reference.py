"""Independent exact divisor enumeration; no JavaScript formulas are imported."""
from itertools import product
from math import gcd, isfinite, lcm

DEFAULTS = {'aTwos': 2, 'aThrees': 1, 'bTwos': 1, 'bThrees': 2}
BOUNDS = {'aTwos': (0, 3), 'aThrees': (0, 2), 'bTwos': (0, 3), 'bThrees': (0, 2)}
DIVISORS = tuple(d for d in range(1, 73) if 72 % d == 0)
IDS = ('divisibility-lattice', 'lattice-projection')


def valuation(n, prime):
    count = 0
    while n % prime == 0:
        n //= prime
        count += 1
    return count


def project(n):
    odd = n
    while odd % 2 == 0:
        odd //= 2
    return n // odd


def compute(model, parameters):
    slug = model.removesuffix('-visual-model')
    if slug not in IDS:
        return NotImplemented
    if not isinstance(parameters, dict) or not set(parameters) <= set(DEFAULTS):
        return {'status': 'invalid_parameters'}
    p = {**DEFAULTS, **parameters}
    if any(type(p[k]) not in (int, float) or not isfinite(p[k]) or int(p[k]) != p[k]
           or not low <= p[k] <= high for k, (low, high) in BOUNDS.items()):
        return {'status': 'invalid_parameters'}
    p = {k: int(v) for k, v in p.items()}
    a = (2 ** p['aTwos']) * (3 ** p['aThrees'])
    b = (2 ** p['bTwos']) * (3 ** p['bThrees'])
    lower = [d for d in DIVISORS if a % d == 0 and b % d == 0]
    upper = [d for d in DIVISORS if d % a == 0 and d % b == 0]
    meet, join = max(lower), min(upper)
    assert meet == gcd(a, b) and join == lcm(a, b)
    pa, pb = project(a), project(b)
    return {
        'status': 'valid', 'a': a, 'b': b, 'meet': meet, 'join': join,
        'meetTwos': valuation(meet, 2), 'meetThrees': valuation(meet, 3),
        'joinTwos': valuation(join, 2), 'joinThrees': valuation(join, 3),
        'projectedA': pa, 'projectedB': pb, 'projectedMeet': project(meet),
        'projectedJoin': project(join), 'meetAfterProjection': gcd(pa, pb),
        'joinAfterProjection': lcm(pa, pb),
        'output': meet if slug == IDS[0] else project(meet),
        'commonDivisors': lower, 'commonMultiples': upper,
        'fiberA': [d for d in DIVISORS if project(d) == pa],
        'fiberB': [d for d in DIVISORS if project(d) == pb]
    }


def all_parameters():
    return [dict(zip(DEFAULTS, values)) for values in product(range(4), range(3), range(4), range(3))]


if __name__ == '__main__':
    import json
    import sys
    requests = json.load(sys.stdin)
    json.dump([compute(r['model'], r['parameters']) for r in requests], sys.stdout)
