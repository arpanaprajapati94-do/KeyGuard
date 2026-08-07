import urllib.request

pages = ['/', '/about/', '/contact/', '/privacy/', '/terms/', '/login/', '/signup/',
         '/generate/?length=16&count=1&use_upper=1&use_lower=1&use_numbers=1&use_symbols=1&exclude_similar=0&exclude_ambiguous=0',
         '/audit/?password=Test%401234', '/passphrase/?words=5']

for p in pages:
    try:
        r = urllib.request.urlopen('http://127.0.0.1:8000' + p)
        print(p, '->', r.status)
    except Exception as e:
        print(p, '-> ERROR', e)

# Check login page content
r = urllib.request.urlopen('http://127.0.0.1:8000/login/')
c = r.read().decode()
login_checks = {
    'login form': 'loginForm' in c,
    'email field': 'loginEmail' in c,
    'password field': 'loginPassword' in c,
    'remember me': 'rememberMe' in c,
    'forgot password': 'Forgot Password' in c,
    'google button': 'Continue with Google' in c,
    'github button': 'Continue with GitHub' in c,
    'demo note': 'Demo Interface Only' in c,
    'signup link': "url 'signup'" in c or 'Sign Up' in c,
}
print('\nLogin page checks:')
for k, v in login_checks.items():
    print(' ', k, ':', 'PASS' if v else 'FAIL')

# Check signup page content
r = urllib.request.urlopen('http://127.0.0.1:8000/signup/')
c = r.read().decode()
signup_checks = {
    'signup form': 'signupForm' in c,
    'full name': 'signupName' in c,
    'email field': 'signupEmail' in c,
    'password field': 'signupPassword' in c,
    'confirm field': 'signupConfirm' in c,
    'strength meter': 'signupStrengthBar' in c,
    'checklist': 'signupChecklist' in c,
    'terms checkbox': 'agreeTerms' in c,
    'google button': 'Continue with Google' in c,
    'demo note': 'Demo Interface Only' in c,
    'login link': "url 'login'" in c or 'Log In' in c,
}
print('\nSignup page checks:')
for k, v in signup_checks.items():
    print(' ', k, ':', 'PASS' if v else 'FAIL')
