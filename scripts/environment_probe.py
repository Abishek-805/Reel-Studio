"""Run separately in every environment; reports rather than assumes CUDA support."""
import importlib
import json
import sys
from pathlib import Path

report = {'python': sys.version, 'executable': sys.executable}
for name in ['torch', 'onnxruntime', 'ctranslate2', 'faster_whisper']:
    try:
        module = importlib.import_module(name)
        item = {'version': getattr(module, '__version__', 'unknown')}
        if name == 'torch':
            item.update(cuda=module.version.cuda, available=module.cuda.is_available(),
                        cudnn=module.backends.cudnn.version())
        if name == 'onnxruntime':
            item['providers'] = module.get_available_providers()
        if name == 'ctranslate2':
            item['cuda_devices'] = module.get_cuda_device_count()
        report[name] = item
    except Exception as exc:
        report[name] = {'error': str(exc)}
output = json.dumps(report, indent=2)
if len(sys.argv) > 1:
    Path(sys.argv[1]).write_text(output, encoding='utf-8')
print(output)
