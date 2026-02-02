import { AICC, Scorm12API, Scorm2004API } from '../node_modules/scorm-again/dist/esm/scorm-again.js';

export { AICC, Scorm12API, Scorm2004API };

export { AICC as AiccAPI };

(function() {
    if (typeof window !== 'undefined') {
        window.AiccAPI = AICC;
        window.AICC = AICC;
        window.Scorm12API = Scorm12API;
        window.Scorm2004API = Scorm2004API;
        
        window.ScormAgain = {
            AiccAPI: AICC,
            AICC: AICC,
            Scorm12API: Scorm12API,
            Scorm2004API: Scorm2004API
        };

        function setupDialogOverrides() {
            if (!window.ScormBridge || !window.ScormBridge.dialogService) {
                return;
            }

            const dialogService = window.ScormBridge.dialogService;
            const originalAlert = window.alert;
            const originalConfirm = window.confirm;
            const originalPrompt = window.prompt;

            window.alert = function(message) {
                console.log('[ScormAgain] Custom alert called:', message);
                if (dialogService) {
                    dialogService.invokeMethodAsync('ShowAlertAsync', String(message))
                        .catch(err => {
                            console.error('[ScormAgain] Alert dialog error:', err);
                            originalAlert(message);
                        });
                } else {
                    originalAlert(message);
                }
            };

            window.confirm = function(message) {
                console.log('[ScormAgain] Custom confirm called:', message);
                if (dialogService) {
                    let result = false;
                    let completed = false;
                    
                    dialogService.invokeMethodAsync('ShowConfirmAsync', String(message))
                        .then(res => {
                            result = res === true;
                            completed = true;
                        })
                        .catch(err => {
                            console.error('[ScormAgain] Confirm dialog error:', err);
                            completed = true;
                            result = originalConfirm(message);
                        });

                    const startTime = Date.now();
                    const maxWait = 30000;
                    while (!completed && (Date.now() - startTime) < maxWait) {
                        const elapsed = Date.now() - startTime;
                        if (elapsed > 100) {
                            const waitUntil = Date.now() + 10;
                            while (Date.now() < waitUntil) {
                            }
                        }
                    }

                    if (!completed) {
                        console.warn('[ScormAgain] Confirm dialog timeout, using fallback');
                        return originalConfirm(message);
                    }

                    return result;
                } else {
                    return originalConfirm(message);
                }
            };

            window.prompt = function(message, defaultValue) {
                console.log('[ScormAgain] Custom prompt called:', message, defaultValue);
                if (dialogService) {
                    let result = null;
                    let completed = false;
                    
                    dialogService.invokeMethodAsync('ShowPromptAsync', String(message), defaultValue || null)
                        .then(res => {
                            result = res;
                            completed = true;
                        })
                        .catch(err => {
                            console.error('[ScormAgain] Prompt dialog error:', err);
                            completed = true;
                            result = originalPrompt(message, defaultValue);
                        });

                    const startTime = Date.now();
                    const maxWait = 30000;
                    while (!completed && (Date.now() - startTime) < maxWait) {
                        const elapsed = Date.now() - startTime;
                        if (elapsed > 100) {
                            const waitUntil = Date.now() + 10;
                            while (Date.now() < waitUntil) {
                            }
                        }
                    }

                    if (!completed) {
                        console.warn('[ScormAgain] Prompt dialog timeout, using fallback');
                        return originalPrompt(message, defaultValue);
                    }

                    return result;
                } else {
                    return originalPrompt(message, defaultValue);
                }
            };

            console.log('[ScormAgain] Dialog overrides applied');
        }

        setupDialogOverrides();

        if (window.ScormBridge) {
            if (window.ScormBridge.dialogService) {
                setupDialogOverrides();
            } else {
                const checkInterval = setInterval(function() {
                    if (window.ScormBridge && window.ScormBridge.dialogService) {
                        setupDialogOverrides();
                        clearInterval(checkInterval);
                    }
                }, 100);

                setTimeout(function() {
                    clearInterval(checkInterval);
                }, 10000);
            }
        }

        window.ScormAgainSetupDialogs = setupDialogOverrides;
    }
})();
