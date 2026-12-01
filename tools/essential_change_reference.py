"""Independent bounded references: complex phase, exact rational windows, Decimal roots."""
from decimal import Decimal, localcontext
from fractions import Fraction
import cmath
import math

FIELDS={
 'complex-logarithm':{'radius':(.25,3),'angle':(-2*math.pi,2*math.pi),'sheet':(-2,2)},
 'continuity':{'pointValue':(-1,1),'delta':(.0625,1.5),'epsilon':(.0625,2)},
 'local-global-optimum':{'tilt':(-.5,.5),'probeX':(-2,2)},
}
def compute(model,parameters):
 slug=model.removesuffix('-visual-model')
 if slug not in FIELDS:return NotImplemented
 if not isinstance(parameters,dict):return {'status':'invalid_parameters'}
 expected=set(FIELDS[slug])|({'family'} if slug=='continuity' else set())
 if set(parameters)!=expected:return {'status':'invalid_parameters'}
 for k,(lo,hi) in FIELDS[slug].items():
  value=parameters[k]
  if type(value) not in (int,float) or not math.isfinite(value) or not lo<=value<=hi:return {'status':'invalid_parameters'}
 p=parameters
 if slug=='complex-logarithm':
  if p['sheet']!=int(p['sheet']):return {'status':'invalid_parameters'}
  z=cmath.rect(p['radius'],p['angle']);arg=cmath.phase(z)
  if p['angle'] in (-math.pi,math.pi):arg=math.pi
  elif p['angle'] in (-2*math.pi,0,2*math.pi):arg=0.
  quarter=p['angle']/(math.pi/2)
  if quarter==int(quarter):
   co,si=[(1,0),(0,1),(-1,0),(0,-1)][int(quarter)%4];z=complex(p['radius']*co,p['radius']*si)
  with localcontext() as ctx:
   ctx.prec=65;real=float(Decimal(str(p['radius'])).ln())
  imag=arg+2*math.pi*p['sheet']
  return {'status':'valid','output':imag,'imaginary':imag,'realPart':real,'principalAngle':arg,'zReal':z.real,'zImag':z.imag,'liftedImaginary':p['angle']+2*math.pi*p['sheet'],'winding':round((p['angle']-arg)/(2*math.pi)),'onCut':p['angle'] in (-math.pi,math.pi),'holomorphicDomain':p['angle'] not in (-math.pi,math.pi)}
 if slug=='continuity':
  if p['family'] not in ('line','jump'):return {'status':'invalid_parameters'}
  jump=p['family']=='jump';c=abs(Fraction(p['pointValue']));bound=(Fraction(1) if jump else Fraction(p['delta']))+c
  passed=bound<Fraction(p['epsilon']) if jump else bound<=Fraction(p['epsilon']);continuous=not jump and p['pointValue']==0
  return {'status':'valid','output':float(bound),'bound':float(bound),'boundAttained':jump,'windowPass':passed,'windowIndicator':int(passed),'continuous':continuous,'continuityIndicator':int(continuous),'leftLimit':-1 if jump else 0,'rightLimit':1 if jump else 0,'limitValue':None if jump else 0}
 with localcontext() as ctx:
  ctx.prec=75;t=Decimal(str(p['tilt']));probe=Decimal(str(p['probeX']))
  def slope(x):return 4*x**3-4*x+t
  def value(x):return (x*x-1)**2+t*x
  def root(lo,hi):
   lo,hi=Decimal(lo),Decimal(hi);flo=slope(lo)
   for _ in range(240):
    mid=(lo+hi)/2;fm=slope(mid)
    if fm==0:return mid
    if (fm>0)==(flo>0):lo,flo=mid,fm
    else:hi=mid
   return (lo+hi)/2
  roots=[Decimal(-1),Decimal(0),Decimal(1)] if t==0 else [root('-2','-0.6'),root('-0.6','0.6'),root('0.6','2')]
  vals=[value(x) for x in roots];best=min(value(Decimal(-2)),*vals,value(Decimal(2)));current=value(probe)
  return {'status':'valid','output':float(current),'cost':float(current),'derivative':float(slope(probe)),'leftMinimumX':float(roots[0]),'leftMinimumValue':float(vals[0]),'barrierX':float(roots[1]),'barrierValue':float(vals[1]),'rightMinimumX':float(roots[2]),'rightMinimumValue':float(vals[2]),'endpointLeftValue':float(value(Decimal(-2))),'endpointRightValue':float(value(Decimal(2))),'globalValue':float(best),'globalCount':2 if t==0 else 1,'globalX':float(roots[0] if t>=0 else roots[2]),'gap':float(max(Decimal(0),current-best))}
