window.ScormBridge = {
    scormInstance: null,
    progressCallback: null,
    trackingInterval: null,
    isInitialized: false,
    apiType: null,

    async initialize(packageId, userId) {
        try {
            if (this.isInitialized) {
                console.warn('SCORM already initialized');
                return true;
            }

            if (typeof window.Scorm2004API === 'undefined' && typeof window.Scorm12API === 'undefined') {
                await this.loadScormLibrary();
                await new Promise(resolve => setTimeout(resolve, 500));
            }

            if (typeof window.Scorm2004API === 'undefined' && typeof window.Scorm12API === 'undefined') {
                console.error('SCORM library not available');
                return false;
            }
            
            await new Promise(resolve => setTimeout(resolve, 300));
            
            if (typeof window.Scorm2004API !== 'undefined') {
                this.scormInstance = new window.Scorm2004API({ logLevel: 0 });
                this.apiType = '2004';
                window.API_1484_11 = this.scormInstance;
                window.API = this.scormInstance;
            } else if (typeof window.Scorm12API !== 'undefined') {
                this.scormInstance = new window.Scorm12API({ logLevel: 0 });
                this.apiType = '12';
                window.API = this.scormInstance;
            } else {
                console.error('No SCORM API available');
                return false;
            }

            await new Promise(resolve => setTimeout(resolve, 500));

            this.isInitialized = true;
            
            this.startProgressTracking();
            return true;
        } catch (error) {
            console.error('Error initializing SCORM:', error);
            return false;
        }
    },

    async loadScormLibrary() {
        return new Promise((resolve, reject) => {
            if (typeof window.ScormAgain !== 'undefined') {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = '/js/scorm/scorm-again-build-library.umd.js';
            script.onload = () => {
                if (typeof window.ScormAgain !== 'undefined') {
                    resolve();
                } else {
                    reject(new Error('SCORM library loaded but ScormAgain not found'));
                }
            };
            script.onerror = () => reject(new Error('Failed to load SCORM library'));
            document.head.appendChild(script);
        });
    },

    startProgressTracking() {
        if (!this.scormInstance || this.trackingInterval) return;

        this.trackingInterval = setInterval(() => {
            this.updateProgress();
        }, 2000);
    },

    updateProgress() {
        if (!this.scormInstance || !this.progressCallback || !this.isInitialized) return;

        try {
            const getValue = (element) => {
                try {
                    const result = this.scormInstance.GetValue(element);
                    return result && result !== 'false' && result !== 'undefined' ? result : '';
                } catch {
                    return '';
                }
            };

            let scormData = {};

            if (this.apiType === '2004') {
                scormData = {
                    'cmi.completion_status': getValue('cmi.completion_status') || '',
                    'cmi.location': getValue('cmi.location') || '',
                    'cmi.score.raw': parseFloat(getValue('cmi.score.raw') || '0') || 0,
                    'cmi.score.min': parseFloat(getValue('cmi.score.min') || '0') || 0,
                    'cmi.score.max': parseFloat(getValue('cmi.score.max') || '0') || 0,
                    'cmi.total_time': getValue('cmi.total_time') || '00:00:00',
                    'cmi.progress_measure': parseFloat(getValue('cmi.progress_measure') || '0') || 0
                };
            } else {
                scormData = {
                    'cmi.core.lesson_status': getValue('cmi.core.lesson_status') || '',
                    'cmi.core.lesson_location': getValue('cmi.core.lesson_location') || '',
                    'cmi.core.score.raw': parseFloat(getValue('cmi.core.score.raw') || '0') || 0,
                    'cmi.core.score.min': parseFloat(getValue('cmi.core.score.min') || '0') || 0,
                    'cmi.core.score.max': parseFloat(getValue('cmi.core.score.max') || '0') || 0,
                    'cmi.core.total_time': getValue('cmi.core.total_time') || '00:00:00',
                    'cmi.progress_measure': parseFloat(getValue('cmi.progress_measure') || '0') || 0
                };
            }

            this.progressCallback.invokeMethodAsync('OnProgressUpdate', scormData).catch(() => {});
        } catch (error) {
            console.error('Error updating progress:', error);
        }
    },

    setProgressCallback(callback) {
        this.progressCallback = callback;
    },

    terminate() {
        if (this.trackingInterval) {
            clearInterval(this.trackingInterval);
            this.trackingInterval = null;
        }
        if (this.scormInstance && this.isInitialized) {
            try {
                this.scormInstance.Terminate('');
                this.scormInstance.Commit('');
            } catch (e) {
                console.error('Error terminating SCORM:', e);
            }
            this.isInitialized = false;
            this.scormInstance = null;
            if (window.API) window.API = null;
            if (window.API_1484_11) window.API_1484_11 = null;
        }
    }
};
