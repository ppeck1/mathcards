"""Independent Decimal references for bounded distance and coordinate models."""
from decimal import Decimal, localcontext
import math
FIELDS={'euclidean-distance':{'px':(-3,3),'py':(-3,3),'qx':(-3,3),'qy':(-3,3)},'metric-space':{'x':(-3,3),'y':(-3,3),'radius':(.25,2.5)},'polar-coordinate':{'radius':(0,3),'angle':(-math.pi,math.pi)}}
def _sincos(a):
    s,c,st,ct=a,Decimal(1),a,Decimal(1)
    for k in range(1,150):
        st*=-a*a/Decimal((2*k)*(2*k+1));ct*=-a*a/Decimal((2*k-1)*(2*k))
        s+=st;c+=ct
        if abs(st)+abs(ct)<Decimal('1e-70'):break
    return s,c

def compute(model,p):
    slug=model.removesuffix('-visual-model')
    if slug not in FIELDS:return NotImplemented
    if not isinstance(p,dict):return {'status':'invalid_parameters'}
    fields=FIELDS[slug];keys=set(fields)|({'metric'} if slug=='metric-space' else set())
    if set(p)!=keys:return {'status':'invalid_parameters'}
    for k,(lo,hi) in fields.items():
        v=p[k]
        if type(v) not in (int,float) or not math.isfinite(v) or not lo<=v<=hi:return {'status':'invalid_parameters'}
    if slug=='metric-space' and p['metric'] not in ('euclidean','manhattan','maximum'):return {'status':'invalid_parameters'}
    with localcontext() as ctx:
        ctx.prec=75;q={k:Decimal(str(p[k])) for k in fields}
        if slug=='euclidean-distance':
            dx,dy=q['qx']-q['px'],q['qy']-q['py']
            return {'status':'valid','output':float((dx*dx+dy*dy).sqrt()),'dx':float(dx),'dy':float(dy)}
        if slug=='metric-space':
            a,b=abs(q['x']),abs(q['y']);v={'euclidean':(a*a+b*b).sqrt(),'manhattan':a+b,'maximum':max(a,b)}[p['metric']]
            return {'status':'valid','output':float(v),'inside':v<q['radius']}
        s,c=_sincos(q['angle'])
        return {'status':'valid','output':float(q['radius']*c),'x':float(q['radius']*c),'y':float(q['radius']*s)}
