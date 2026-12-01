"""Independent high-precision state enumeration and ideal-gas expansion checks."""
from decimal import Decimal, localcontext
import math

R=Decimal('8.31446261815324')
MIN_NORMAL=2**-1022
DEFAULTS={
 'boltzmann-populations':dict(temperature=500,gap=600,degeneracy=2),
 'ideal-mixing-entropy':dict(fraction=.25,moles=2,temperature=300),
}
BOUNDS={
 'boltzmann-populations':dict(temperature=(200,1000),gap=(0,2000),degeneracy=(1,4)),
 'ideal-mixing-entropy':dict(fraction=(0,1),moles=(0,4),temperature=(250,600)),
}

def compute(model,parameters):
 slug=model.removesuffix('-visual-model')
 if slug not in DEFAULTS:return NotImplemented
 if not isinstance(parameters,dict) or not set(parameters)<=set(DEFAULTS[slug]):return {'status':'invalid_parameters'}
 p={**DEFAULTS[slug],**parameters}
 for key,(lo,hi) in BOUNDS[slug].items():
  value=p[key]
  if type(value) not in (int,float) or not math.isfinite(value) or not lo<=value<=hi:return {'status':'invalid_parameters'}
 if slug=='boltzmann-populations' and int(p['degeneracy'])!=p['degeneracy']:return {'status':'invalid_parameters'}
 with localcontext() as ctx:
  ctx.prec=450
  d={k:Decimal.from_float(float(v)) for k,v in p.items()}
  if slug=='boltzmann-populations':
   ratio=d['gap']/d['temperature'];weight=(-ratio).exp()
   weights=[Decimal(1)]+[weight]*int(p['degeneracy'])
   normalizer=sum(weights)
   probabilities=[w/normalizer for w in weights]
   upper=sum(probabilities[1:]);mean=sum(d['gap']*prob for prob in probabilities[1:])
   if p['gap']>0 and (p['gap']/p['temperature']==0 or float(mean)<MIN_NORMAL):return {'status':'precision_failure'}
   values=dict(gapRatio=ratio,boltzmannFactor=weight,upperWeight=sum(weights[1:]),partitionFunction=normalizer,lowerProbability=probabilities[0],perUpperProbability=probabilities[1],upperProbability=upper,meanEnergyOverKb=mean,output=upper)
  else:
   x=d['fraction'];other=1-x;n=d['moles'];a=n*x;b=n*other
   factor=Decimal(0)
   if 0<x<1:factor=x*(1/x).ln()+other*(1/other).ln()
   # Each present ideal species expands isothermally from x_i V to V.
   expansion_a=Decimal(0) if not x else a*R*(1/x).ln()
   expansion_b=Decimal(0) if not other else b*R*(1/other).ln()
   entropy=expansion_a+expansion_b;free=-d['temperature']*entropy
   if p['moles']>0:
    if p['fraction']>0 and float(a)<MIN_NORMAL or p['fraction']<1 and float(b)<MIN_NORMAL:return {'status':'precision_failure'}
    if 0<p['fraction']<1 and (float(entropy)<MIN_NORMAL or abs(float(free))<MIN_NORMAL):return {'status':'precision_failure'}
   values=dict(otherFraction=other,amountA=a,amountB=b,compositionFactor=factor,gasConstant=R,entropy=entropy,freeEnergy=free,output=entropy)
  return {'status':'valid',**{k:float(v) if v else 0.0 for k,v in values.items()}}
