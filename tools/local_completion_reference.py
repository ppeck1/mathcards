"""Navigation-state oracle. This does not validate mathematical examples."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IDS = frozenset(json.loads((ROOT/'content/planning/local-completion-plan.json').read_text(encoding='utf-8'))['ids'])


def compute(model, parameters):
    suffix = '-visual-model'
    if not model.endswith(suffix) or model[:-len(suffix)] not in IDS:
        return NotImplemented
    if not isinstance(parameters, dict) or set(parameters) != {'stage','example'}:
        return {'status': 'invalid_parameters', 'output': None}
    if parameters['example'] not in ('case-1','case-2','case-3','case-4','case-5'):
        return {'status':'invalid_parameters','output':None}
    value = parameters['stage']
    if type(value) not in (int, float) or value not in (1, 2, 3):
        return {'status': 'invalid_parameters', 'output': None}
    return {'status': 'valid', 'output': value}
