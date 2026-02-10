window.ScormBridge = {
    courseId: null,
    learnerId: null,
    dotNetRef: null,
    scormAPI: null,
    initialized: false,
    checkInterval: null,
    dataStore: {},
    slideCurrent: null,
    slideTotal: null,
    slideCheckInterval: null,
    saveTimeout: null,

    initialize: function (courseId, learnerId, dotNetRef) {
        this.courseId = courseId;
        this.learnerId = learnerId;
        this.dotNetRef = dotNetRef;

        this.loadFromLocalStorage();

        this.setupParentAPI();
        this.startSlideTracking();
        
        const frame = document.getElementById('scorm-frame');
        if (!frame)
            return;

        if (frame.contentDocument && frame.contentDocument.readyState === 'complete') {
            this.waitForScormAPI();
        } else {
            frame.addEventListener('load', () => {
                setTimeout(() => {
                    this.waitForScormAPI();
                }, 1000);
            }, { once: true });
            
            const checkLoaded = setInterval(() => {
                try {
                    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') {
                        clearInterval(checkLoaded);
                        setTimeout(() => {
                            this.waitForScormAPI();
                        }, 1000);
                    }
                } catch (e) {
                }
            }, 500);
            
            setTimeout(() => clearInterval(checkLoaded), 30000);
        }
    },

    setupParentAPI: function () {
        if (!window.API && !window.API_1484_11) {
            const self = this;
            const initializeFunc = (param) => {
                return 'true';
            };
            
            const finishFunc = (param) => {
                self.saveProgress();
                return 'true';
            };
            
            const getValueFunc = (element) => {
                const value = self.dataStore[element] || '';
                return value;
            };
            
            const setValueFunc = (element, value) => {
                self.dataStore[element] = value;
                clearTimeout(self.saveTimeout);
                self.saveTimeout = setTimeout(() => {
                    self.saveProgress();
                }, 1000);
                return 'true';
            };
            
            const commitFunc = (param) => {
                self.saveProgress();
                return 'true';
            };
            
            const apiObject = {
                LMSInitialize: initializeFunc,
                LMSFinish: finishFunc,
                LMSGetValue: getValueFunc,
                LMSSetValue: setValueFunc,
                LMSCommit: commitFunc,
                LMSGetLastError: () => '0',
                LMSGetErrorString: (errorCode) => '',
                LMSGetDiagnostic: (errorCode) => '',

                Initialize: initializeFunc,
                Terminate: finishFunc,
                GetValue: getValueFunc,
                SetValue: setValueFunc,
                Commit: commitFunc,
                GetLastError: () => '0',
                GetErrorString: () => '',
                GetDiagnostic: () => ''
            };
            
            window.API = apiObject;
            window.parent.API = apiObject;
            window.top.API = apiObject;
            
            window.API_1484_11 = apiObject;
            window.parent.API_1484_11 = apiObject;
            window.top.API_1484_11 = apiObject;
        }
    },

    getStorageKey: function () {
        if (!this.courseId || !this.learnerId) {
            return null;
        }

        return 'scorm_progress_' + this.courseId + '_' + this.learnerId;
    },

    loadFromLocalStorage: function () {
        try {
            const key = this.getStorageKey();
            if (!key || !window.localStorage)
                return;

            const stored = window.localStorage.getItem(key);
            if (!stored)
                return;

            const parsed = JSON.parse(stored);
            if (parsed && typeof parsed === 'object')
                this.dataStore = parsed;
        } catch (e) {
        }
    },

    saveToLocalStorage: function (data) {
        try {
            const key = this.getStorageKey();
            if (!key || !window.localStorage)
                return;

            this.dataStore = Object.assign({}, this.dataStore || {}, data || {});

            window.localStorage.setItem(key, JSON.stringify(this.dataStore));
        } catch (e) {
        }
    },

    waitForScormAPI: function () {
        const maxAttempts = 100; 
        let attempts = 0;
        
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
        }
        
        this.checkInterval = setInterval(() => {
            attempts++;
            
            const frame = document.getElementById('scorm-frame');
            if (!frame) {
                clearInterval(this.checkInterval);
                return;
            }

            let api = null;
            
            try {
                const win = frame.contentWindow;
                const doc = frame.contentDocument || (win && win.document);
                
                if (win) {
                    api = win.API || 
                          win.API_1484_11 ||
                          (win.parent && win.parent.API) ||
                          (win.top && win.top.API);
                }
                
                if (!api && doc) {
                    api = doc.API || 
                          (doc.defaultView && doc.defaultView.API);
                }
                
                if (!api && win) {
                    if (win.Scorm12API) {
                        api = this.createScormAgainWrapper(win.Scorm12API);
                    } else if (win.Scorm2004API) {
                        api = this.createScormAgainWrapper(win.Scorm2004API);
                    }
                }
                
                if (api) {
                    this.scormAPI = api;
                    this.initialized = true;
                    clearInterval(this.checkInterval);
                    this.checkInterval = null;
                    this.setupProgressTracking();
                    return;
                }
            } catch (e) {
            }
            
            if (attempts >= maxAttempts) {
                clearInterval(this.checkInterval);
                this.checkInterval = null;
            }
        }, 300); 
    },

    createScormAgainWrapper: function (scormAgainAPI) {
        return {
            LMSGetValue: function (key) {
                try {
                    if (scormAgainAPI.get) {
                        return scormAgainAPI.get(key);
                    }
                    return null;
                } catch (e) {
                    return null;
                }
            },
            LMSSetValue: function (key, value) {
                try {
                    if (scormAgainAPI.set) {
                        return scormAgainAPI.set(key, value);
                    }
                    return false;
                } catch (e) {
                    return false;
                }
            }
        };
    },

    setupProgressTracking: function () {
        if (!this.scormAPI) return;

        setInterval(() => {
            this.saveProgress();
        }, 5000);

        window.addEventListener('beforeunload', () => {
            this.saveProgress();
        });

        this.startSlideTracking();

        this.applyStoredDataToApi();
    },

    applyStoredDataToApi: function () {
        if (!this.scormAPI || !this.scormAPI.LMSSetValue || !this.dataStore)
            return;

        try {
            for (const key in this.dataStore) {
                if (!Object.prototype.hasOwnProperty.call(this.dataStore, key)) continue;
                const value = this.dataStore[key];
                try {
                    this.scormAPI.LMSSetValue(key, value);
                } catch (inner) {
                }
            }
        } catch (e) {
        }
    },

    startSlideTracking: function () {
        if (this.slideCheckInterval) {
            clearInterval(this.slideCheckInterval);
            this.slideCheckInterval = null;
        }

        const update = () => {
            const frame = document.getElementById('scorm-frame');
            if (!frame || !frame.contentWindow) {
                return;
            }

            try {
                const win = frame.contentWindow;
                let total = null;
                let current = null;

                if (Array.isArray(win.pageArray)) {
                    total = win.pageArray.length;
                }

                if (typeof win.currentPage === 'number') {
                    current = win.currentPage;
                } else if (this.scormAPI && this.scormAPI.LMSGetValue) {
                    const locationValue = this.scormAPI.LMSGetValue('cmi.location');
                    if (locationValue !== null && locationValue !== undefined && locationValue !== '') {
                        const parsed = parseInt(locationValue, 10);
                        if (!isNaN(parsed)) {
                            current = parsed;
                        }
                    }
                }

                if (total === null || current === null || total <= 0) {
                    return;
                }

                if (this.slideCurrent === current && this.slideTotal === total) {
                    return;
                }

                this.slideCurrent = current;
                this.slideTotal = total;

                if (this.dotNetRef) {
                    this.dotNetRef.invokeMethodAsync('UpdateSlideProgress', current, total).catch(function (e) {
                    });
                }
            } catch (e) {
            }
        };

        update();
        this.slideCheckInterval = setInterval(update, 1000);
    },

    saveProgress: function () {
        try {
            const scormData = {};

            const getFromStore = (key) => {
                return this.dataStore[key] || null;
            };

            const getValue = (key) => {
                const storeValue = getFromStore(key);
                if (storeValue !== null) {
                    return storeValue;
                }

                if (this.scormAPI) {
                    try {
                        return this.scormAPI.LMSGetValue ? this.scormAPI.LMSGetValue(key) : null;
                    } catch (e) {
                        return null;
                    }
                }

                return null;
            };

            scormData['cmi.core.lesson_status'] = getValue('cmi.core.lesson_status');
            scormData['cmi.core.score.raw'] = getValue('cmi.core.score.raw');
            scormData['cmi.core.score.max'] = getValue('cmi.core.score.max');
            scormData['cmi.core.score.min'] = getValue('cmi.core.score.min');
            scormData['cmi.core.lesson_location'] = getValue('cmi.core.lesson_location');
            scormData['cmi.core.session_time'] = getValue('cmi.core.session_time');
            scormData['cmi.core.total_time'] = getValue('cmi.core.total_time');
            scormData['cmi.core.exit'] = getValue('cmi.core.exit');
            scormData['cmi.suspend_data'] = getValue('cmi.suspend_data');

            scormData['cmi.completion_status'] = getValue('cmi.completion_status');
            scormData['cmi.success_status'] = getValue('cmi.success_status');
            scormData['cmi.score.raw'] = getValue('cmi.score.raw');
            scormData['cmi.score.max'] = getValue('cmi.score.max');
            scormData['cmi.score.min'] = getValue('cmi.score.min');
            scormData['cmi.location'] = getValue('cmi.location');
            scormData['cmi.session_time'] = getValue('cmi.session_time');
            scormData['cmi.total_time'] = getValue('cmi.total_time');
            scormData['cmi.exit'] = getValue('cmi.exit');
            scormData['cmi.suspend_data'] = getValue('cmi.suspend_data');

            const filteredData = {};
            for (const [key, value] of Object.entries(scormData)) {
                if (value !== null && value !== undefined) {
                    filteredData[key] = String(value);
                }
            }

            if (Object.keys(filteredData).length > 0)
                this.saveToLocalStorage(filteredData);
        } catch (e) {
        }
    },

    terminate: function () {
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
            this.checkInterval = null;
        }
        if (this.slideCheckInterval) {
            clearInterval(this.slideCheckInterval);
            this.slideCheckInterval = null;
        }
        this.saveProgress();
        this.initialized = false;
        this.scormAPI = null;
    }
};

window.clickFileInput = function (inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.click();
    }
};

window.clearFileInput = function (inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.value = '';
    }
};

window.setupFileDrop = function (inputId, dropZoneId) {
    const input = document.getElementById(inputId);
    const dropZone = document.getElementById(dropZoneId);
    
    if (!input || !dropZone)
        return;

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('drag-over');
        }, false);
    });

    dropZone.addEventListener('drop', function (e) {
        const dt = e.dataTransfer;
        const files = dt.files;

        if (files.length > 0) {
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(files[0]);
            input.files = dataTransfer.files;
            
            const event = new Event('change', { bubbles: true });
            input.dispatchEvent(event);
        }
    }, false);
};
