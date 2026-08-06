import urllib.request

pages = ['/', '/about/', '/contact/', '/privacy/', '/terms/', '/generate/?length=16&count=1&use_upper=1&use_lower=1&use_numbers=1&use_symbols=1&exclude_similar=0&exclude_ambiguous=0', '/audit/?password=Test%401234', '/passphrase/?words=5']

for p in pages:
    try:
        r = urllib.request.urlopen('http://127.0.0.1:8000' + p)
        print(p, '->', r.status)
    except Exception as e:
        print(p, '-> ERROR', e)

# Check home page content
r = urllib.request.urlopen('http://127.0.0.1:8000/')
c = r.read().decode()
checks = {
    'generator section': 'id="generator"' in c,
    'audit section': 'id="audit"' in c,
    'passphrase section': 'id="passphrase"' in c,
    'preset buttons': 'preset-btn' in c,
    'rules checklist': 'rulesChecklist' in c,
    'tip box': 'tipBox' in c,
    'floating icons': 'floating-icons' in c,
    'typed text': 'typedText' in c,
    'tool switch': 'tool-btn' in c,
}
print('\nHome page content checks:')
for k, v in checks.items():
    print(' ', k, ':', 'PASS' if v else 'FAIL')
