/* ============================================================
   KeyGuard - Password Security Toolkit JavaScript
   Handles all features: generator, presets, audit, passphrase,
   checklist, tips, copy, show/hide, regenerate, export, history
   ============================================================ */

(function () {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function () {

        // ----- DOM Elements -----
        const lengthSlider = document.getElementById('lengthSlider');
        const lengthValue = document.getElementById('lengthValue');
        const passwordCount = document.getElementById('passwordCount');
        const countValue = document.getElementById('countValue');
        const useUpper = document.getElementById('useUpper');
        const useLower = document.getElementById('useLower');
        const useNumbers = document.getElementById('useNumbers');
        const useSymbols = document.getElementById('useSymbols');
        const excludeSimilar = document.getElementById('excludeSimilar');
        const excludeAmbiguous = document.getElementById('excludeAmbiguous');
        const generateBtn = document.getElementById('generateBtn');
        const passwordText = document.getElementById('passwordText');
        const charCount = document.getElementById('charCount');
        const copyBtn = document.getElementById('copyBtn');
        const toggleBtn = document.getElementById('toggleBtn');
        const regenerateBtn = document.getElementById('regenerateBtn');
        const exportBtn = document.getElementById('exportBtn');
        const strengthBar = document.getElementById('strengthBar');
        const strengthLabel = document.getElementById('strengthLabel');
        const entropyValue = document.getElementById('entropyValue');
        const crackTimeValue = document.getElementById('crackTimeValue');
        const securityScore = document.getElementById('securityScore');
        const multiOutput = document.getElementById('multiOutput');
        const multiList = document.getElementById('multiList');
        const loadingOverlay = document.getElementById('loadingOverlay');
        const historyList = document.getElementById('historyList');
        const historyEmpty = document.getElementById('historyEmpty');
        const clearHistoryBtn = document.getElementById('clearHistoryBtn');
        const rulesChecklist = document.getElementById('rulesChecklist');
        const tipText = document.getElementById('tipText');
        const presetBtns = document.querySelectorAll('.preset-btn');
        const toolBtns = document.querySelectorAll('.tool-btn');
        const generatorSection = document.getElementById('generator');
        const auditSection = document.getElementById('audit');
        const passphraseSection = document.getElementById('passphrase');
        const auditPassword = document.getElementById('auditPassword');
        const auditBtn = document.getElementById('auditBtn');
        const auditResults = document.getElementById('auditResults');
        const auditScoreRing = document.getElementById('auditScoreRing');
        const auditScoreValue = document.getElementById('auditScoreValue');
        const auditScoreGrade = document.getElementById('auditScoreGrade');
        const auditLength = document.getElementById('auditLength');
        const auditEntropy = document.getElementById('auditEntropy');
        const auditCrackTime = document.getElementById('auditCrackTime');
        const auditCommon = document.getElementById('auditCommon');
        const auditSuggestions = document.getElementById('auditSuggestions');
        const passphraseWords = document.getElementById('passphraseWords');
        const passphraseWordCount = document.getElementById('passphraseWordCount');
        const passphraseSeparator = document.getElementById('passphraseSeparator');
        const passphraseBtn = document.getElementById('passphraseBtn');
        const passphraseText = document.getElementById('passphraseText');
        const passphraseCopyBtn = document.getElementById('passphraseCopyBtn');

        // ----- Guard: only run if generator exists on page -----
        if (!generateBtn) return;

        // ----- State -----
        let currentPassword = '';
        let isHidden = false;
        let history = [];
        let favorites = [];
        const MAX_HISTORY = 50;
        const MAX_FAVORITES = 20;
        const STORAGE_KEYS = {
            HISTORY: 'keyguard-history',
            FAVORITES: 'keyguard-favorites',
            SOUNDS: 'keyguard-sounds-enabled'
        };

        // ----- Storage -----
        function loadFromStorage() {
            try {
                const savedHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
                if (savedHistory) {
                    history = JSON.parse(savedHistory);
                }
                const savedFavorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
                if (savedFavorites) {
                    favorites = JSON.parse(savedFavorites);
                }
            } catch (e) {
                console.warn('Failed to load from localStorage:', e);
            }
        }

        function saveHistory() {
            try {
                localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
            } catch (e) {
                console.warn('Failed to save history:', e);
            }
        }

        function saveFavorites() {
            try {
                localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
            } catch (e) {
                console.warn('Failed to save favorites:', e);
            }
        }

        // Load persisted data
        loadFromStorage();

        // Security tips
        const TIPS = [
            'Never reuse the same password for multiple accounts.',
            'Use a password manager to store your credentials securely.',
            'Enable two-factor authentication wherever possible.',
            'Avoid using personal information like birthdays or names.',
            'A 16-character password is exponentially stronger than an 8-character one.',
            'Change compromised passwords immediately.',
            'Use a unique passphrase for your most important accounts.',
            'Never share your passwords via email or messages.',
            'Regularly check for data breaches affecting your accounts.',
            'Longer passwords are generally more secure than complex short ones.'
        ];

        // Generator presets
        const PRESETS = {
            banking: { length: 20, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: false },
            bank: { length: 24, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: false },
            email: { length: 16, upper: true, lower: true, numbers: true, symbols: true, similar: false, ambiguous: false },
            gaming: { length: 18, upper: true, lower: true, numbers: true, symbols: true, similar: false, ambiguous: false },
            social: { length: 14, upper: true, lower: true, numbers: true, symbols: false, similar: false, ambiguous: false },
            developer: { length: 24, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: true },
            wifi: { length: 16, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: true },
            crypto: { length: 32, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: true },
            medical: { length: 20, upper: true, lower: true, numbers: true, symbols: false, similar: false, ambiguous: false },
            work: { length: 22, upper: true, lower: true, numbers: true, symbols: true, similar: true, ambiguous: false }
        };

        // ----- Utility: get current options -----
        function getOptions() {
            return {
                length: parseInt(lengthSlider.value, 10),
                count: parseInt(passwordCount.value, 10),
                use_upper: useUpper.checked,
                use_lower: useLower.checked,
                use_numbers: useNumbers.checked,
                use_symbols: useSymbols.checked,
                exclude_similar: excludeSimilar.checked,
                exclude_ambiguous: excludeAmbiguous.checked
            };
        }

        // ----- Utility: build query string -----
        function buildQuery(options) {
            const params = new URLSearchParams();
            params.set('length', options.length);
            params.set('count', options.count);
            params.set('use_upper', options.use_upper ? '1' : '0');
            params.set('use_lower', options.use_lower ? '1' : '0');
            params.set('use_numbers', options.use_numbers ? '1' : '0');
            params.set('use_symbols', options.use_symbols ? '1' : '0');
            params.set('exclude_similar', options.exclude_similar ? '1' : '0');
            params.set('exclude_ambiguous', options.exclude_ambiguous ? '1' : '0');
            return params.toString();
        }

        // ----- Request password from server -----
        async function requestPassword() {
            const options = getOptions();
            const query = buildQuery(options);

            generateBtn.disabled = true;
            loadingOverlay.classList.add('active');

            try {
                const response = await fetch('/generate/?' + query, {
                    method: 'GET',
                    headers: { 'Accept': 'application/json' }
                });

                if (!response.ok) {
                    throw new Error('Server error: ' + response.status);
                }

                const data = await response.json();
                displayPassword(data);
                return data;
            } catch (error) {
                console.error('Password generation failed:', error);
                window.showToast('Failed to generate password. Please try again.', 'error');
            } finally {
                generateBtn.disabled = false;
                loadingOverlay.classList.remove('active');
            }
        }

        // ----- Display the generated password -----
        function displayPassword(data) {
            currentPassword = data.primary;
            passwordText.textContent = currentPassword;
            charCount.textContent = data.length + ' characters';

            // Strength
            const levels = {
                1: 'Weak',
                2: 'Medium',
                3: 'Strong',
                4: 'Very Strong'
            };
            strengthLabel.textContent = data.strength_label || levels[data.strength_level] || '—';

            // Bar fill percentage
            const pctMap = { 1: 25, 2: 50, 3: 75, 4: 100, 0: 0 };
            const pct = pctMap[data.strength_level] || 0;
            strengthBar.style.width = pct + '%';
            strengthBar.setAttribute('data-level', data.strength_level || '0');

            // Metrics
            entropyValue.textContent = data.entropy + ' bits';
            crackTimeValue.textContent = data.crack_time || '—';
            securityScore.textContent = (data.score || 0) + '%';

            // Multiple passwords
            if (data.passwords && data.passwords.length > 1) {
                renderMultiple(data.passwords);
            } else {
                multiOutput.style.display = 'none';
                multiList.innerHTML = '';
            }

            // Add to history
            addToHistory(data.passwords || [currentPassword]);

            // Update checklist
            updateChecklist(currentPassword);

            // Reset visibility to show
            if (isHidden) {
                isHidden = false;
                toggleBtn.querySelector('.eye-open').style.display = 'block';
                toggleBtn.querySelector('.eye-closed').style.display = 'none';
                passwordText.style.fontFamily = 'inherit';
            }
        }

        // ----- Live checklist -----
        function updateChecklist(pwd) {
            if (!rulesChecklist) return;
            const rules = {
                upper: /[A-Z]/.test(pwd),
                lower: /[a-z]/.test(pwd),
                number: /[0-9]/.test(pwd),
                symbol: /[^A-Za-z0-9]/.test(pwd),
                length: pwd.length >= 16,
                entropy: true
            };
            rulesChecklist.querySelectorAll('li[data-rule]').forEach(function (li) {
                const rule = li.getAttribute('data-rule');
                const passed = rules[rule] || false;
                li.classList.toggle('passed', passed);
                const icon = li.querySelector('.rule-icon');
                if (icon) icon.textContent = passed ? '✓' : '✗';
            });
        }

        // ----- Render multiple passwords -----
        function renderMultiple(passwords) {
            multiOutput.style.display = 'block';
            multiList.innerHTML = '';
            passwords.forEach(function (pwd, index) {
                const item = document.createElement('div');
                item.className = 'multi-item';
                item.innerHTML = '<span>' + pwd + '</span>';
                const copyItem = document.createElement('button');
                copyItem.className = 'icon-btn copy-item';
                copyItem.setAttribute('aria-label', 'Copy password ' + (index + 1));
                copyItem.title = 'Copy';
                copyItem.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
                copyItem.addEventListener('click', function () {
                    copyToClipboard(pwd);
                });
                item.appendChild(copyItem);
                multiList.appendChild(item);
            });
        }

        // ----- History -----
        function addToHistory(passwords) {
            passwords.forEach(function (pwd) {
                if (!history.includes(pwd)) {
                    history.unshift(pwd);
                }
            });
            if (history.length > MAX_HISTORY) {
                history = history.slice(0, MAX_HISTORY);
            }
            saveHistory();
            renderHistory();
        }

        function renderHistory() {
            if (!historyList) return;
            if (history.length === 0) {
                if (historyEmpty) historyEmpty.style.display = 'block';
                historyList.innerHTML = '';
                return;
            }
            if (historyEmpty) historyEmpty.style.display = 'none';
            historyList.innerHTML = '';
            history.forEach(function (pwd) {
                const item = document.createElement('div');
                item.className = 'history-item';
                item.innerHTML = '<span>' + pwd + '</span>';
                const actions = document.createElement('div');
                actions.className = 'history-actions';

                const copy = document.createElement('button');
                copy.className = 'icon-btn';
                copy.setAttribute('aria-label', 'Copy password');
                copy.title = 'Copy';
                copy.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
                copy.addEventListener('click', function () {
                    copyToClipboard(pwd);
                });

                const fav = document.createElement('button');
                fav.className = 'icon-btn fav-btn';
                fav.setAttribute('aria-label', 'Add to favorites');
                fav.title = 'Favorite';
                fav.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
                fav.addEventListener('click', function () {
                    toggleFavorite(pwd);
                });

                actions.appendChild(copy);
                actions.appendChild(fav);
                item.appendChild(actions);
                historyList.appendChild(item);
            });
        }

        function clearHistory() {
            history = [];
            saveHistory();
            renderHistory();
            window.showToast('History cleared', 'info');
        }

        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', clearHistory);
        }

        const clearFavoritesBtn = document.getElementById('clearFavoritesBtn');
        function clearFavorites() {
            favorites = [];
            saveFavorites();
            renderFavorites();
            window.showToast('Favorites cleared', 'info');
        }
        if (clearFavoritesBtn) {
            clearFavoritesBtn.addEventListener('click', clearFavorites);
        }

        // ----- Favorites -----
        function toggleFavorite(password) {
            const index = favorites.indexOf(password);
            if (index > -1) {
                favorites.splice(index, 1);
                window.showToast('Removed from favorites', 'info');
            } else {
                if (favorites.length >= MAX_FAVORITES) {
                    window.showToast('Favorites limit reached (' + MAX_FAVORITES + ')', 'error');
                    return;
                }
                favorites.unshift(password);
                window.showToast('Added to favorites', 'success');
            }
            saveFavorites();
            renderFavorites();
        }

        function renderFavorites() {
            const favList = document.getElementById('favList');
            const favEmpty = document.getElementById('favEmpty');
            if (!favList) return;

            if (favorites.length === 0) {
                if (favEmpty) favEmpty.style.display = 'block';
                favList.innerHTML = '';
                return;
            }
            if (favEmpty) favEmpty.style.display = 'none';
            favList.innerHTML = '';
            favorites.forEach(function (pwd) {
                const item = document.createElement('div');
                item.className = 'history-item';
                item.innerHTML = '<span>' + pwd + '</span>';
                const actions = document.createElement('div');
                actions.className = 'history-actions';

                const copy = document.createElement('button');
                copy.className = 'icon-btn';
                copy.setAttribute('aria-label', 'Copy password');
                copy.title = 'Copy';
                copy.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
                copy.addEventListener('click', function () {
                    copyToClipboard(pwd);
                });

                const remove = document.createElement('button');
                remove.className = 'icon-btn';
                remove.setAttribute('aria-label', 'Remove from favorites');
                remove.title = 'Remove';
                remove.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
                remove.addEventListener('click', function () {
                    toggleFavorite(pwd);
                });

                actions.appendChild(copy);
                actions.appendChild(remove);
                item.appendChild(actions);
                favList.appendChild(item);
            });
        }

        // ----- Clipboard -----
        function copyToClipboard(text) {
            if (!text) {
                window.showToast('No password to copy. Generate one first.', 'info');
                return;
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    window.showToast('Copied to clipboard!', 'success');
                }).catch(function () {
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }
        }

        function fallbackCopy(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                window.showToast('Copied to clipboard!', 'success');
            } catch (err) {
                window.showToast('Failed to copy', 'error');
            }
            document.body.removeChild(textarea);
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', function () {
                copyToClipboard(currentPassword);
            });
        }

        // ----- Show/Hide -----
        function toggleVisibility() {
            if (!currentPassword) {
                window.showToast('No password to show. Generate one first.', 'info');
                return;
            }
            isHidden = !isHidden;
            const eyeOpen = toggleBtn.querySelector('.eye-open');
            const eyeClosed = toggleBtn.querySelector('.eye-closed');
            if (isHidden) {
                passwordText.textContent = '•'.repeat(currentPassword.length);
                eyeOpen.style.display = 'none';
                eyeClosed.style.display = 'block';
            } else {
                passwordText.textContent = currentPassword;
                eyeOpen.style.display = 'block';
                eyeClosed.style.display = 'none';
            }
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', toggleVisibility);
        }

        // ----- Regenerate -----
        if (regenerateBtn) {
            regenerateBtn.addEventListener('click', function () {
                requestPassword();
            });
        }

        // ----- Export TXT -----
        function exportPasswords() {
            if (!currentPassword) {
                window.showToast('No password to export. Generate one first.', 'info');
                return;
            }
            const options = getOptions();
            const timestamp = new Date().toISOString().split('T')[0];
            const header = 'KeyGuard Password Export\nGenerated: ' + timestamp +
                '\nLength: ' + options.length + ' characters\n\n';
            const body = history.length > 0
                ? history.join('\n')
                : currentPassword;
            const content = header + body;

            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'keyguard-passwords.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            window.showToast('Passwords exported as TXT file', 'success');
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', exportPasswords);
        }

        // ----- Slider updates -----
        function updateLength() {
            lengthValue.textContent = lengthSlider.value;
            charCount.textContent = lengthSlider.value + ' characters';
        }

        function updateCount() {
            countValue.textContent = passwordCount.value;
        }

        if (lengthSlider) {
            lengthSlider.addEventListener('input', updateLength);
        }
        if (passwordCount) {
            passwordCount.addEventListener('input', updateCount);
        }

        // ----- Generate on checkbox change (auto) -----
        [useUpper, useLower, useNumbers, useSymbols, excludeSimilar, excludeAmbiguous].forEach(function (el) {
            if (el) {
                el.addEventListener('change', function () {
                    if (currentPassword) {
                        requestPassword();
                    }
                });
            }
        });

        // ----- Generate button -----
        if (generateBtn) {
            generateBtn.addEventListener('click', function () {
                requestPassword();
            });
        }

        // ----- Presets -----
        function applyPreset(preset) {
            const p = PRESETS[preset];
            if (!p) return;
            lengthSlider.value = p.length;
            lengthValue.textContent = p.length;
            charCount.textContent = p.length + ' characters';
            useUpper.checked = p.upper;
            useLower.checked = p.lower;
            useNumbers.checked = p.numbers;
            useSymbols.checked = p.symbols;
            excludeSimilar.checked = p.similar;
            excludeAmbiguous.checked = p.ambiguous;
            presetBtns.forEach(function (btn) {
                btn.classList.toggle('active', btn.dataset.preset === preset);
            });
            requestPassword();
            window.showToast('Preset applied: ' + preset, 'info');
        }

        presetBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyPreset(this.dataset.preset);
            });
        });

        // ----- Tool switching -----
        function switchTool(tool) {
            toolBtns.forEach(function (btn) {
                const isActive = btn.dataset.tool === tool;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            generatorSection.style.display = tool === 'generator' ? 'block' : 'none';
            auditSection.style.display = tool === 'audit' ? 'block' : 'none';
            passphraseSection.style.display = tool === 'passphrase' ? 'block' : 'none';
            const compareSection = document.getElementById('compare');
            if (compareSection) compareSection.style.display = tool === 'compare' ? 'block' : 'none';
        }

        toolBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                switchTool(this.dataset.tool);
            });
        });

        // ----- Audit tool -----
        async function runAudit() {
            const password = auditPassword.value;
            if (!password) {
                window.showToast('Please enter a password to analyze.', 'info');
                return;
            }

            const csrfToken = document.querySelector('meta[name="csrf-token"]');
            const headers = {
                'Accept': 'application/json',
                'X-CSRFToken': csrfToken ? csrfToken.getAttribute('content') : ''
            };

            auditBtn.disabled = true;
            try {
                const response = await fetch('/audit/', {
                    method: 'POST',
                    headers: headers,
                    body: new URLSearchParams({ password: password })
                });
                if (!response.ok) {
                    throw new Error('Server error: ' + response.status);
                }
                const data = await response.json();
                renderAudit(data);
            } catch (error) {
                console.error('Audit failed:', error);
                window.showToast('Failed to analyze password. Please try again.', 'error');
            } finally {
                auditBtn.disabled = false;
            }
        }

        function renderAudit(data) {
            auditResults.style.display = 'flex';
            auditScoreValue.textContent = data.score;
            auditScoreGrade.textContent = data.strength_label;
            auditLength.textContent = data.length + ' chars';
            auditEntropy.textContent = data.entropy + ' bits';
            auditCrackTime.textContent = data.crack_time;
            auditCommon.textContent = data.is_common ? 'Yes ⚠️' : 'No ✅';

            // Score ring
            const deg = (data.score / 100) * 360;
            auditScoreRing.style.background = 'conic-gradient(var(--primary) ' + deg + 'deg, var(--input-bg) ' + deg + 'deg)';

            // Suggestions
            auditSuggestions.innerHTML = '';
            if (data.suggestions && data.suggestions.length) {
                data.suggestions.forEach(function (s) {
                    const li = document.createElement('li');
                    li.textContent = s;
                    auditSuggestions.appendChild(li);
                });
            }
        }

        if (auditBtn) {
            auditBtn.addEventListener('click', runAudit);
        }
        if (auditPassword) {
            auditPassword.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    runAudit();
                }
            });
        }

        // ----- Passphrase -----
        async function generatePassphrase() {
            const words = passphraseWords.value;
            const separator = passphraseSeparator.value || '-';
            passphraseBtn.disabled = true;
            try {
                const response = await fetch('/passphrase/?words=' + words + '&separator=' + encodeURIComponent(separator), {
                    method: 'GET',
                    headers: { 'Accept': 'application/json' }
                });
                if (!response.ok) {
                    throw new Error('Server error: ' + response.status);
                }
                const data = await response.json();
                passphraseText.textContent = data.passphrase;
            } catch (error) {
                console.error('Passphrase generation failed:', error);
                window.showToast('Failed to generate passphrase. Please try again.', 'error');
            } finally {
                passphraseBtn.disabled = false;
            }
        }

        if (passphraseBtn) {
            passphraseBtn.addEventListener('click', generatePassphrase);
        }
        if (passphraseWords) {
            passphraseWords.addEventListener('input', function () {
                passphraseWordCount.textContent = passphraseWords.value;
            });
        }
        if (passphraseCopyBtn) {
            passphraseCopyBtn.addEventListener('click', function () {
                copyToClipboard(passphraseText.textContent === 'Click to generate a passphrase' ? '' : passphraseText.textContent);
            });
        }

        // ----- Password Comparison Tool -----
        async function comparePasswords() {
            const pwd1 = document.getElementById('comparePwd1').value;
            const pwd2 = document.getElementById('comparePwd2').value;
            const compareResults = document.getElementById('compareResults');
            const compareError = document.getElementById('compareError');

            if (!pwd1 || !pwd2) {
                if (compareError) compareError.style.display = 'block';
                if (compareResults) compareResults.style.display = 'none';
                return;
            }
            if (compareError) compareError.style.display = 'none';

            const csrfToken = document.querySelector('meta[name="csrf-token"]');
            const headers = {
                'Accept': 'application/json',
                'X-CSRFToken': csrfToken ? csrfToken.getAttribute('content') : ''
            };

            compareBtn.disabled = true;
            try {
                const [res1, res2] = await Promise.all([
                    fetch('/audit/', {
                        method: 'POST',
                        headers: headers,
                        body: new URLSearchParams({ password: pwd1 })
                    }),
                    fetch('/audit/', {
                        method: 'POST',
                        headers: headers,
                        body: new URLSearchParams({ password: pwd2 })
                    })
                ]);

                if (!res1.ok || !res2.ok) {
                    throw new Error('Server error: ' + res1.status + '/' + res2.status);
                }

                const audit1 = await res1.json();
                const audit2 = await res2.json();

                const score1 = audit1.score;
                const score2 = audit2.score;
                const entropy1 = audit1.entropy;
                const entropy2 = audit2.entropy;
                const length1 = audit1.length;
                const length2 = audit2.length;

                let winner = 'tie';
                if (score1 > score2) winner = 'left';
                else if (score2 > score1) winner = 'right';

                if (compareResults) {
                    compareResults.style.display = 'flex';
                    compareResults.innerHTML = '<div class="compare-card ' + (winner === 'left' ? 'winner' : '') + '">' +
                        '<h4>Password 1</h4>' +
                        '<div class="compare-score">' + score1 + '%</div>' +
                        '<div class="compare-metrics"><span>' + length1 + ' chars</span><span>' + entropy1 + ' bits</span></div>' +
                        '</div>' +
                        '<div class="compare-vs">VS</div>' +
                        '<div class="compare-card ' + (winner === 'right' ? 'winner' : '') + '">' +
                        '<h4>Password 2</h4>' +
                        '<div class="compare-score">' + score2 + '%</div>' +
                        '<div class="compare-metrics"><span>' + length2 + ' chars</span><span>' + entropy2 + ' bits</span></div>' +
                        '</div>';

                    if (winner !== 'tie') {
                        const winnerText = document.createElement('div');
                        winnerText.className = 'compare-winner';
                        winnerText.textContent = (winner === 'left' ? 'Password 1' : 'Password 2') + ' is stronger';
                        compareResults.appendChild(winnerText);
                    }
                }
            } catch (error) {
                console.error('Comparison failed:', error);
                window.showToast('Failed to compare passwords. Please try again.', 'error');
            } finally {
                compareBtn.disabled = false;
            }
        }

        const compareBtn = document.getElementById('compareBtn');
        if (compareBtn) {
            compareBtn.addEventListener('click', comparePasswords);
        }
        ['comparePwd1', 'comparePwd2'].forEach(function (id) {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('keydown', function (e) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        comparePasswords();
                    }
                });
            }
        });

        // ----- Security tip rotation -----
        function rotateTip() {
            if (!tipText) return;
            const random = Math.floor(Math.random() * TIPS.length);
            tipText.textContent = TIPS[random];
        }
        rotateTip();
        setInterval(rotateTip, 8000);

        // ----- Keyboard shortcut (Enter = Generate) -----
        document.addEventListener('keydown', function (e) {
            const tag = e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.key === 'Enter') {
                e.preventDefault();
                requestPassword();
            }
        });

        // ----- Initialize -----
        requestPassword();

    });
})();
