"""Independent high-precision exponential solution of two declared decay rules.

Decimal exp at 400 digits supplies reference values. This is a mathematical
cross-check, not empirical validation of a neuron or synapse.
"""
from decimal import Decimal, localcontext
import math

DEFAULTS = {
    'passive-membrane': dict(time=10, tau=10, initial=-50, rest=-70),
    'synaptic-decay': dict(time=3, tau=3, initialConductance=5, drivingDifference=60),
}
BOUNDS = {
    'passive-membrane': dict(time=(0,80),tau=(5,40),initial=(-80,-40),rest=(-80,-50)),
    'synaptic-decay': dict(time=(0,30),tau=(1,12),initialConductance=(0,10),drivingDifference=(-40,80)),
}

def compute(model, parameters):
    slug=model.removesuffix('-visual-model')
    if slug not in DEFAULTS:
        return NotImplemented
    if not isinstance(parameters,dict) or not set(parameters)<=set(DEFAULTS[slug]):
        return {'status':'invalid_parameters'}
    p={**DEFAULTS[slug],**parameters}
    if any(type(p[k]) not in (int,float) or not math.isfinite(p[k]) or not lo<=p[k]<=hi for k,(lo,hi) in BOUNDS[slug].items()):
        return {'status':'invalid_parameters'}
    active=p['initial']!=p['rest'] if slug=='passive-membrane' else p['initialConductance']!=0
    if p['time']>0 and p['time']/p['tau']==0 and active:
        return {'status':'precision_failure'}
    with localcontext() as ctx:
        ctx.prec=400
        q={k:Decimal.from_float(float(v)) for k,v in p.items()}
        ratio=q['time']/q['tau']
        remaining=(-ratio).exp()
        values=dict(elapsedRatio=ratio,remainingFraction=remaining,lostFraction=1-remaining)
        if slug=='passive-membrane':
            offset=q['initial']-q['rest']
            values.update(initialOffset=offset,residual=offset*remaining,voltageChange=offset*(remaining-1),output=q['rest']+offset*remaining)
            if offset and (float(offset*remaining)==0 or float(values['output'])==p['rest']):
                return {'status':'precision_failure'}
        else:
            conductance=q['initialConductance']*remaining
            current=conductance*q['drivingDifference']
            initial=q['initialConductance']*q['drivingDifference']
            for v,nonzero in [(conductance,p['initialConductance']!=0),(initial,p['initialConductance']!=0 and p['drivingDifference']!=0),(current,p['initialConductance']!=0 and p['drivingDifference']!=0)]:
                if nonzero and abs(float(v))<2**-1022:
                    return {'status':'precision_failure'}
            values.update(conductance=conductance,initialCurrent=initial,output=current)
        result={'status':'valid',**{k:float(v) for k,v in values.items()}}
        if slug=='synaptic-decay':
            result['currentDirection']='inward' if result['output']>0 else 'outward' if result['output']<0 else 'zero current'
        return result
