var le = {
  /***/
  916: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        AICC: function() {
          return (
            /* binding */
            J
          );
        }
      });
      var p = c(635), x = c(941), M = c(989), i = c(340), o = c(589), C = c(784), w = i.aicc_constants.error_descriptions, g = function(F) {
        (0, p.__extends)(S, F);
        function S(t) {
          var d = this, v, E, h, r;
          return {}.hasOwnProperty.call(w, String(t)) ? d = F.call(this, t, ((v = w[String(t)]) === null || v === void 0 ? void 0 : v.basicMessage) || "Unknown rror", (E = w[String(t)]) === null || E === void 0 ? void 0 : E.detailMessage) || this : d = F.call(this, 101, ((h = w[101]) === null || h === void 0 ? void 0 : h.basicMessage) || "General error", (r = w[101]) === null || r === void 0 ? void 0 : r.detailMessage) || this, d;
        }
        return S;
      }(C.ValidationError), A = c(319), L = c(797), b = c(449);
      function a(F, S, t) {
        return (0, b.checkValidFormat)(F, S, L.scorm12_errors.TYPE_MISMATCH, g, t);
      }
      var u = c(417), l = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t.comments = new n(), t;
        }
        return S.prototype.initialize = function() {
          var t;
          F.prototype.initialize.call(this), (t = this.comments) === null || t === void 0 || t.initialize();
        }, S.prototype.reset = function() {
          var t;
          this._initialized = !1, (t = this.comments) === null || t === void 0 || t.reset();
        }, S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            comments: this.comments
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), n = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          return F.call(this, {
            children: i.aicc_constants.comments_children,
            errorCode: L.scorm12_errors.INVALID_SET_VALUE,
            errorClass: g
          }) || this;
        }
        return S;
      }(o.CMIArray), m = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t._content = "", t._location = "", t._time = "", t;
        }
        return S.prototype.reset = function() {
          this._initialized = !1, this._content = "", this._location = "", this._time = "";
        }, Object.defineProperty(S.prototype, "content", {
          get: function() {
            return this._content;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._content = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "location", {
          get: function() {
            return this._location;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._location = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "time", {
          get: function() {
            return this._time;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMITime) && (this._time = t);
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            content: this.content,
            location: this.location,
            time: this.time
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), f = c(181), _ = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this, i.aicc_constants.student_preference_children) || this;
          return t._lesson_type = "", t._text_color = "", t._text_location = "", t._text_size = "", t._video = "", t.windows = new o.CMIArray({
            errorCode: L.scorm12_errors.INVALID_SET_VALUE,
            errorClass: g,
            children: ""
          }), t;
        }
        return S.prototype.initialize = function() {
          var t;
          F.prototype.initialize.call(this), (t = this.windows) === null || t === void 0 || t.initialize();
        }, Object.defineProperty(S.prototype, "lesson_type", {
          get: function() {
            return this._lesson_type;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._lesson_type = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "text_color", {
          get: function() {
            return this._text_color;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._text_color = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "text_location", {
          get: function() {
            return this._text_location;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._text_location = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "text_size", {
          get: function() {
            return this._text_size;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._text_size = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "video", {
          get: function() {
            return this._video;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._video = t);
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            audio: this.audio,
            language: this.language,
            lesson_type: this.lesson_type,
            speed: this.speed,
            text: this.text,
            text_color: this.text_color,
            text_location: this.text_location,
            text_size: this.text_size,
            video: this.video,
            windows: this.windows
          };
          return delete this.jsonString, t;
        }, S;
      }(f.CMIStudentPreference), I = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t.__children = i.aicc_constants.student_demographics_children, t._city = "", t._class = "", t._company = "", t._country = "", t._experience = "", t._familiar_name = "", t._instructor_name = "", t._title = "", t._native_language = "", t._state = "", t._street_address = "", t._telephone = "", t._years_experience = "", t;
        }
        return S.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(S.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "city", {
          get: function() {
            return this._city;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._city = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "class", {
          get: function() {
            return this._class;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._class = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "company", {
          get: function() {
            return this._company;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._company = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "country", {
          get: function() {
            return this._country;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._country = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "experience", {
          get: function() {
            return this._experience;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._experience = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "familiar_name", {
          get: function() {
            return this._familiar_name;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._familiar_name = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "instructor_name", {
          get: function() {
            return this._instructor_name;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._instructor_name = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "title", {
          get: function() {
            return this._title;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._title = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "native_language", {
          get: function() {
            return this._native_language;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._native_language = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "state", {
          get: function() {
            return this._state;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._state = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "street_address", {
          get: function() {
            return this._street_address;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._street_address = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "telephone", {
          get: function() {
            return this._telephone;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._telephone = t;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "years_experience", {
          get: function() {
            return this._years_experience;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._years_experience = t;
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            city: this.city,
            class: this.class,
            company: this.company,
            country: this.country,
            experience: this.experience,
            familiar_name: this.familiar_name,
            instructor_name: this.instructor_name,
            title: this.title,
            native_language: this.native_language,
            state: this.state,
            street_address: this.street_address,
            telephone: this.telephone,
            years_experience: this.years_experience
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), T = c(434), O = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          return F.call(this, {
            children: i.aicc_constants.tries_children
          }) || this;
        }
        return S;
      }(o.CMIArray), j = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t._status = "", t._time = "", t.score = new T.CMIScore({
            score_children: i.aicc_constants.score_children,
            score_range: u.aicc_regex.score_range,
            invalidErrorCode: L.scorm12_errors.INVALID_SET_VALUE,
            invalidTypeCode: L.scorm12_errors.TYPE_MISMATCH,
            invalidRangeCode: L.scorm12_errors.VALUE_OUT_OF_RANGE,
            errorClass: g
          }), t;
        }
        return S.prototype.initialize = function() {
          var t;
          F.prototype.initialize.call(this), (t = this.score) === null || t === void 0 || t.initialize();
        }, S.prototype.reset = function() {
          var t;
          this._initialized = !1, this._status = "", this._time = "", (t = this.score) === null || t === void 0 || t.reset();
        }, Object.defineProperty(S.prototype, "status", {
          get: function() {
            return this._status;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIStatus2) && (this._status = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "time", {
          get: function() {
            return this._time;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMITime) && (this._time = t);
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            status: this.status,
            time: this.time,
            score: this.score
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), V = c(532), Y = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          return F.call(this, {
            children: i.aicc_constants.attempt_records_children
          }) || this;
        }
        return S;
      }(o.CMIArray), W = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t._lesson_status = "", t.score = new T.CMIScore({
            score_children: i.aicc_constants.score_children,
            score_range: u.aicc_regex.score_range,
            invalidErrorCode: L.scorm12_errors.INVALID_SET_VALUE,
            invalidTypeCode: L.scorm12_errors.TYPE_MISMATCH,
            invalidRangeCode: L.scorm12_errors.VALUE_OUT_OF_RANGE,
            errorClass: g
          }), t;
        }
        return S.prototype.initialize = function() {
          var t;
          F.prototype.initialize.call(this), this._lesson_status = "", (t = this.score) === null || t === void 0 || t.initialize();
        }, S.prototype.reset = function() {
          var t;
          this._initialized = !1, (t = this.score) === null || t === void 0 || t.reset();
        }, Object.defineProperty(S.prototype, "lesson_status", {
          get: function() {
            return this._lesson_status;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIStatus2) && (this._lesson_status = t);
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            lesson_status: this.lesson_status,
            score: this.score
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), H = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this, i.aicc_constants.student_data_children) || this;
          return t._tries_during_lesson = "", t.tries = new O(), t.attempt_records = new Y(), t;
        }
        return S.prototype.initialize = function() {
          var t, d;
          F.prototype.initialize.call(this), (t = this.tries) === null || t === void 0 || t.initialize(), (d = this.attempt_records) === null || d === void 0 || d.initialize();
        }, S.prototype.reset = function() {
          var t, d;
          this._initialized = !1, (t = this.tries) === null || t === void 0 || t.reset(!0), (d = this.attempt_records) === null || d === void 0 || d.reset(!0);
        }, Object.defineProperty(S.prototype, "tries_during_lesson", {
          get: function() {
            return this._tries_during_lesson;
          },
          set: function(t) {
            if (this.initialized)
              throw new g(L.scorm12_errors.READ_ONLY_ELEMENT);
            this._tries_during_lesson = t;
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            mastery_score: this.mastery_score,
            max_time_allowed: this.max_time_allowed,
            time_limit_action: this.time_limit_action,
            tries: this.tries,
            attempt_records: this.attempt_records
          };
          return delete this.jsonString, t;
        }, S;
      }(V.CMIStudentData), X = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          return F.call(this, {
            children: i.aicc_constants.paths_children
          }) || this;
        }
        return S;
      }(o.CMIArray), k = function(F) {
        (0, p.__extends)(S, F);
        function S() {
          var t = F.call(this) || this;
          return t._location_id = "", t._date = "", t._time = "", t._status = "", t._why_left = "", t._time_in_element = "", t;
        }
        return S.prototype.reset = function() {
          this._initialized = !1, this._location_id = "", this._date = "", this._time = "", this._status = "", this._why_left = "", this._time_in_element = "";
        }, Object.defineProperty(S.prototype, "location_id", {
          get: function() {
            return this._location_id;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._location_id = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "date", {
          get: function() {
            return this._date;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._date = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "time", {
          get: function() {
            return this._time;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMITime) && (this._time = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "status", {
          get: function() {
            return this._status;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIStatus2) && (this._status = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "why_left", {
          get: function() {
            return this._why_left;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMIString256) && (this._why_left = t);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(S.prototype, "time_in_element", {
          get: function() {
            return this._time_in_element;
          },
          set: function(t) {
            a(t, u.aicc_regex.CMITime) && (this._time_in_element = t);
          },
          enumerable: !1,
          configurable: !0
        }), S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            location_id: this.location_id,
            date: this.date,
            time: this.time,
            status: this.status,
            why_left: this.why_left,
            time_in_element: this.time_in_element
          };
          return delete this.jsonString, t;
        }, S;
      }(A.BaseCMI), ee = function(F) {
        (0, p.__extends)(S, F);
        function S(t) {
          t === void 0 && (t = !1);
          var d = F.call(this, i.aicc_constants.cmi_children) || this;
          return t && d.initialize(), d.student_preference = new _(), d.student_data = new H(), d.student_demographics = new I(), d.evaluation = new l(), d.paths = new X(), d;
        }
        return S.prototype.initialize = function() {
          var t, d, v, E, h;
          F.prototype.initialize.call(this), (t = this.student_preference) === null || t === void 0 || t.initialize(), (d = this.student_data) === null || d === void 0 || d.initialize(), (v = this.student_demographics) === null || v === void 0 || v.initialize(), (E = this.evaluation) === null || E === void 0 || E.initialize(), (h = this.paths) === null || h === void 0 || h.initialize();
        }, S.prototype.toJSON = function() {
          this.jsonString = !0;
          var t = {
            suspend_data: this.suspend_data,
            launch_data: this.launch_data,
            comments: this.comments,
            comments_from_lms: this.comments_from_lms,
            core: this.core,
            objectives: this.objectives,
            student_data: this.student_data,
            student_preference: this.student_preference,
            student_demographics: this.student_demographics,
            interactions: this.interactions,
            evaluation: this.evaluation,
            paths: this.paths
          };
          return delete this.jsonString, t;
        }, S;
      }(M.CMI), te = c(331), q = c(864), J = function(F) {
        (0, p.__extends)(S, F);
        function S(t) {
          var d = F.call(this, t) || this;
          return d.cmi = new ee(), d.nav = new te.NAV(), d;
        }
        return S.prototype.getChildElement = function(t, d, v) {
          var E = F.prototype.getChildElement.call(this, t, d, v);
          return E || ((0, q.stringMatches)(t, "cmi\\.evaluation\\.comments\\.\\d+") ? E = new m() : (0, q.stringMatches)(t, "cmi\\.student_data\\.tries\\.\\d+") ? E = new j() : (0, q.stringMatches)(t, "cmi\\.student_data\\.attempt_records\\.\\d+") ? E = new W() : (0, q.stringMatches)(t, "cmi\\.paths\\.\\d+") && (E = new k())), E;
        }, S.prototype.replaceWithAnotherScormAPI = function(t) {
          this.cmi = t.cmi, this.nav = t.nav;
        }, S;
      }(x.Scorm12API);
    }
  ),
  /***/
  429: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        default: function() {
          return (
            /* binding */
            L
          );
        }
      });
      var p = c(635), x = c(589), M = c(784), i = c(340), o = c(864), C = c(56), w = {
        autocommit: !1,
        autocommitSeconds: 10,
        asyncCommit: !1,
        sendFullCommit: !0,
        lmsCommitUrl: !1,
        dataCommitFormat: "json",
        commitRequestDataType: "application/json;charset=UTF-8",
        autoProgress: !1,
        logLevel: C.LogLevelEnum.ERROR,
        selfReportSessionTime: !1,
        alwaysSendTotalTime: !1,
        renderCommonCommitFields: !1,
        strict_errors: !0,
        xhrHeaders: {},
        xhrWithCredentials: !1,
        fetchMode: "cors",
        responseHandler: function(b) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var a, u;
            return (0, p.__generator)(this, function(l) {
              switch (l.label) {
                case 0:
                  return typeof b < "u" ? [4, b.text()] : [3, 2];
                case 1:
                  return a = l.sent(), u = null, a && (u = JSON.parse(a)), u === null || !{}.hasOwnProperty.call(u, "result") ? b.status === 200 ? [2, {
                    result: i.global_constants.SCORM_TRUE,
                    errorCode: 0
                  }] : [2, {
                    result: i.global_constants.SCORM_FALSE,
                    errorCode: 101
                  }] : [2, {
                    result: u.result,
                    errorCode: u.errorCode ? u.errorCode : u.result === i.global_constants.SCORM_TRUE ? 0 : 101
                  }];
                case 2:
                  return [2, {
                    result: i.global_constants.SCORM_FALSE,
                    errorCode: 101
                  }];
              }
            });
          });
        },
        requestHandler: function(b) {
          return b;
        },
        onLogMessage: function(b, a) {
          switch (b) {
            case "4":
            case 4:
            case "ERROR":
            case C.LogLevelEnum.ERROR:
              console.error(a);
              break;
            case "3":
            case 3:
            case "WARN":
            case C.LogLevelEnum.WARN:
              console.warn(a);
              break;
            case "2":
            case 2:
            case "INFO":
            case C.LogLevelEnum.INFO:
              console.info(a);
              break;
            case "1":
            case 1:
            case "DEBUG":
            case C.LogLevelEnum.DEBUG:
              console.debug ? console.debug(a) : console.log(a);
              break;
          }
        },
        scoItemIds: [],
        scoItemIdValidator: !1,
        globalObjectiveIds: []
      }, g = function() {
        function b(a, u, l) {
          this._cancelled = !1, this._API = a, this._timeout = setTimeout(this.wrapper.bind(this), u), this._callback = l;
        }
        return b.prototype.cancel = function() {
          this._cancelled = !0, this._timeout && clearTimeout(this._timeout);
        }, b.prototype.wrapper = function() {
          var a = this;
          this._cancelled || function() {
            return (0, p.__awaiter)(a, void 0, void 0, function() {
              return (0, p.__generator)(this, function(u) {
                switch (u.label) {
                  case 0:
                    return [4, this._API.commit(this._callback)];
                  case 1:
                    return [2, u.sent()];
                }
              });
            });
          }();
        }, b;
      }(), A = function() {
        function b(a, u) {
          var l = this.constructor, n, m;
          if (this._settings = w, l === b)
            throw new TypeError("Cannot construct BaseAPI instances directly");
          this.currentState = i.global_constants.STATE_NOT_INITIALIZED, this.lastErrorCode = "0", this.listenerArray = [], this._error_codes = a, u && (this.settings = (0, p.__assign)((0, p.__assign)({}, w), u)), this.apiLogLevel = (n = this.settings.logLevel) !== null && n !== void 0 ? n : C.LogLevelEnum.ERROR, this.selfReportSessionTime = (m = this.settings.selfReportSessionTime) !== null && m !== void 0 ? m : !1;
        }
        return b.prototype.commonReset = function(a) {
          this.apiLog("reset", "Called", C.LogLevelEnum.INFO), this.settings = (0, p.__assign)((0, p.__assign)({}, this.settings), a), this.clearScheduledCommit(), this.currentState = i.global_constants.STATE_NOT_INITIALIZED, this.lastErrorCode = "0", this.listenerArray = [], this.startingData = {};
        }, b.prototype.initialize = function(a, u, l) {
          var n = i.global_constants.SCORM_FALSE;
          return this.isInitialized() ? this.throwSCORMError(this._error_codes.INITIALIZED, u) : this.isTerminated() ? this.throwSCORMError(this._error_codes.TERMINATED, l) : (this.selfReportSessionTime && this.cmi.setStartTime(), this.currentState = i.global_constants.STATE_INITIALIZED, this.lastErrorCode = "0", n = i.global_constants.SCORM_TRUE, this.processListeners(a)), this.apiLog(a, "returned: " + n, C.LogLevelEnum.INFO), this.clearSCORMError(n), n;
        }, b.prototype.apiLog = function(a, u, l, n) {
          u = (0, o.formatMessage)(a, u, n), l >= this.apiLogLevel && this.settings.onLogMessage(l, u);
        }, Object.defineProperty(b.prototype, "error_codes", {
          get: function() {
            return this._error_codes;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(b.prototype, "settings", {
          get: function() {
            return this._settings;
          },
          set: function(a) {
            this._settings = (0, p.__assign)((0, p.__assign)({}, this._settings), a);
          },
          enumerable: !1,
          configurable: !0
        }), b.prototype.terminate = function(a, u) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var l, n;
            return (0, p.__generator)(this, function(m) {
              switch (m.label) {
                case 0:
                  return l = i.global_constants.SCORM_FALSE, this.checkState(u, this._error_codes.TERMINATION_BEFORE_INIT, this._error_codes.MULTIPLE_TERMINATION) ? (this.currentState = i.global_constants.STATE_TERMINATED, [4, this.storeData(!0)]) : [3, 2];
                case 1:
                  n = m.sent(), typeof n.errorCode < "u" && n.errorCode > 0 && this.throwSCORMError(n.errorCode), l = typeof n < "u" && n.result ? n.result : i.global_constants.SCORM_FALSE, u && (this.lastErrorCode = "0"), l = i.global_constants.SCORM_TRUE, this.processListeners(a), m.label = 2;
                case 2:
                  return this.apiLog(a, "returned: " + l, C.LogLevelEnum.INFO), this.clearSCORMError(l), [2, l];
              }
            });
          });
        }, b.prototype.getValue = function(a, u, l) {
          var n = "";
          if (this.checkState(u, this._error_codes.RETRIEVE_BEFORE_INIT, this._error_codes.RETRIEVE_AFTER_TERM)) {
            u && (this.lastErrorCode = "0");
            try {
              n = this.getCMIValue(l);
            } catch (m) {
              n = this.handleValueAccessException(m, n);
            }
            this.processListeners(a, l);
          }
          return this.apiLog(a, ": returned: " + n, C.LogLevelEnum.INFO, l), n === void 0 ? "" : (this.clearSCORMError(n), n);
        }, b.prototype.setValue = function(a, u, l, n, m) {
          m !== void 0 && (m = String(m));
          var f = i.global_constants.SCORM_FALSE;
          if (this.checkState(l, this._error_codes.STORE_BEFORE_INIT, this._error_codes.STORE_AFTER_TERM)) {
            l && (this.lastErrorCode = "0");
            try {
              f = this.setCMIValue(n, m);
            } catch (_) {
              this.handleValueAccessException(_, f);
            }
            this.processListeners(a, n, m);
          }
          return f === void 0 && (f = i.global_constants.SCORM_FALSE), String(this.lastErrorCode) === "0" && this.settings.autocommit && this.scheduleCommit(this.settings.autocommitSeconds * 1e3, u), this.apiLog(a, ": " + m + ": result: " + f, C.LogLevelEnum.INFO, n), this.clearSCORMError(f), f;
        }, b.prototype.commit = function(a) {
          return (0, p.__awaiter)(this, arguments, void 0, function(u, l) {
            var n, m;
            return l === void 0 && (l = !1), (0, p.__generator)(this, function(f) {
              switch (f.label) {
                case 0:
                  return this.clearScheduledCommit(), n = i.global_constants.SCORM_FALSE, this.checkState(l, this._error_codes.COMMIT_BEFORE_INIT, this._error_codes.COMMIT_AFTER_TERM) ? [4, this.storeData(!1)] : [3, 2];
                case 1:
                  m = f.sent(), m.errorCode && m.errorCode > 0 && this.throwSCORMError(m.errorCode), n = typeof m < "u" && m.result ? m.result : i.global_constants.SCORM_FALSE, this.apiLog(u, " Result: " + n, C.LogLevelEnum.DEBUG, "HttpRequest"), l && (this.lastErrorCode = "0"), this.processListeners(u), f.label = 2;
                case 2:
                  return this.apiLog(u, "returned: " + n, C.LogLevelEnum.INFO), this.clearSCORMError(n), [2, n];
              }
            });
          });
        }, b.prototype.getLastError = function(a) {
          var u = String(this.lastErrorCode);
          return this.processListeners(a), this.apiLog(a, "returned: " + u, C.LogLevelEnum.INFO), u;
        }, b.prototype.getErrorString = function(a, u) {
          var l = "";
          return u !== null && u !== "" && (l = this.getLmsErrorMessageDetails(u), this.processListeners(a)), this.apiLog(a, "returned: " + l, C.LogLevelEnum.INFO), l;
        }, b.prototype.getDiagnostic = function(a, u) {
          var l = "";
          return u !== null && u !== "" && (l = this.getLmsErrorMessageDetails(u, !0), this.processListeners(a)), this.apiLog(a, "returned: " + l, C.LogLevelEnum.INFO), l;
        }, b.prototype.checkState = function(a, u, l) {
          return this.isNotInitialized() ? (this.throwSCORMError(u), !1) : a && this.isTerminated() ? (this.throwSCORMError(l), !1) : !0;
        }, b.prototype.getLmsErrorMessageDetails = function(a, u) {
          throw new Error("The getLmsErrorMessageDetails method has not been implemented");
        }, b.prototype.getCMIValue = function(a) {
          throw new Error("The getCMIValue method has not been implemented");
        }, b.prototype.setCMIValue = function(a, u) {
          throw new Error("The setCMIValue method has not been implemented");
        }, b.prototype._commonSetCMIValue = function(a, u, l, n) {
          if (!l || l === "")
            return i.global_constants.SCORM_FALSE;
          for (var m = l.split("."), f = this, _ = i.global_constants.SCORM_FALSE, I = !1, T = "The data model element passed to ".concat(a, " (").concat(l, ") is not a valid SCORM data model element."), O = u ? this._error_codes.UNDEFINED_DATA_MODEL : this._error_codes.GENERAL, j = 0; j < m.length; j++) {
            var V = m[j];
            if (!V)
              return this.throwSCORMError(O, T), i.global_constants.SCORM_FALSE;
            if (j === m.length - 1)
              u && V.substring(0, 8) === "{target=" ? this.isInitialized() ? this.throwSCORMError(this._error_codes.READ_ONLY_ELEMENT) : f = (0, p.__assign)((0, p.__assign)({}, f), { attribute: n }) : this._checkObjectHasProperty(f, V) ? ((0, o.stringMatches)(l, "\\.correct_responses\\.\\d+") && this.isInitialized() && this.validateCorrectResponse(l, n), (!u || this.lastErrorCode === "0") && (f[V] = n, _ = i.global_constants.SCORM_TRUE)) : this.throwSCORMError(O, T);
            else {
              if (f = f[V], !f) {
                this.throwSCORMError(O, T);
                break;
              }
              if (f instanceof x.CMIArray) {
                var Y = parseInt(m[j + 1] || "0", 10);
                if (!isNaN(Y)) {
                  var W = f.childArray[Y];
                  if (W)
                    f = W, I = !0;
                  else {
                    var H = this.getChildElement(l, n, I);
                    I = !0, H ? (f.initialized && H.initialize(), f.childArray.push(H), f = H) : this.throwSCORMError(O, T);
                  }
                  j++;
                }
              }
            }
          }
          return _ === i.global_constants.SCORM_FALSE && this.apiLog(a, "There was an error setting the value for: ".concat(l, ", value of: ").concat(n), C.LogLevelEnum.WARN), _;
        }, b.prototype._commonGetCMIValue = function(a, u, l) {
          if (!l || l === "")
            return "";
          for (var n = l.split("."), m = this, f = null, _ = "The data model element passed to ".concat(a, " (").concat(l, ") has not been initialized."), I = "The data model element passed to ".concat(a, " (").concat(l, ") is not a valid SCORM data model element."), T = u ? this._error_codes.UNDEFINED_DATA_MODEL : this._error_codes.GENERAL, O = 0; O < n.length; O++) {
            if (f = n[O], !f) {
              this.throwSCORMError(T, I);
              return;
            }
            if (u) {
              if (String(f).substring(0, 8) === "{target=" && typeof m._isTargetValid == "function") {
                var j = String(f).substring(8, String(f).length - 9);
                return m._isTargetValid(j);
              } else if (!this._checkObjectHasProperty(m, f)) {
                this.throwSCORMError(T, I);
                return;
              }
            } else if (O === n.length - 1 && !this._checkObjectHasProperty(m, f)) {
              this.throwSCORMError(T, I);
              return;
            }
            if (m = m[f], m === void 0) {
              this.throwSCORMError(T, I);
              break;
            }
            if (m instanceof x.CMIArray) {
              var V = parseInt(n[O + 1] || "", 10);
              if (!isNaN(V)) {
                var Y = m.childArray[V];
                if (Y)
                  m = Y;
                else {
                  this.throwSCORMError(this._error_codes.VALUE_NOT_INITIALIZED, _);
                  break;
                }
                O++;
              }
            }
          }
          if (m == null)
            u || (f === "_children" ? this.throwSCORMError(this._error_codes.CHILDREN_ERROR) : f === "_count" && this.throwSCORMError(this._error_codes.COUNT_ERROR));
          else
            return m;
        }, b.prototype.isInitialized = function() {
          return this.currentState === i.global_constants.STATE_INITIALIZED;
        }, b.prototype.isNotInitialized = function() {
          return this.currentState === i.global_constants.STATE_NOT_INITIALIZED;
        }, b.prototype.isTerminated = function() {
          return this.currentState === i.global_constants.STATE_TERMINATED;
        }, b.prototype.on = function(a, u) {
          var l, n;
          if (u)
            for (var m = a.split(" "), f = 0; f < m.length; f++) {
              var _ = (l = m[f]) === null || l === void 0 ? void 0 : l.split(".");
              if (!_ || _.length === 0)
                return;
              var I = _[0], T = null;
              _.length > 1 && (T = (n = m[f]) === null || n === void 0 ? void 0 : n.replace(I + ".", "")), this.listenerArray.push({
                functionName: I,
                CMIElement: T,
                callback: u
              }), this.apiLog("on", "Added event listener: ".concat(this.listenerArray.length), C.LogLevelEnum.INFO, I);
            }
        }, b.prototype.off = function(a, u) {
          var l, n;
          if (u)
            for (var m = a.split(" "), f = function(O) {
              var j = (l = m[O]) === null || l === void 0 ? void 0 : l.split(".");
              if (!j || j.length === 0)
                return { value: void 0 };
              var V = j[0], Y = null;
              j.length > 1 && (Y = (n = m[O]) === null || n === void 0 ? void 0 : n.replace(V + ".", ""));
              var W = _.listenerArray.findIndex(function(H) {
                return H.functionName === V && H.CMIElement === Y && H.callback === u;
              });
              W !== -1 && (_.listenerArray.splice(W, 1), _.apiLog("off", "Removed event listener: ".concat(_.listenerArray.length), C.LogLevelEnum.INFO, V));
            }, _ = this, I = 0; I < m.length; I++) {
              var T = f(I);
              if (typeof T == "object")
                return T.value;
            }
        }, b.prototype.clear = function(a) {
          for (var u, l, n = a.split(" "), m = function(T) {
            var O = (u = n[T]) === null || u === void 0 ? void 0 : u.split(".");
            if (!O || (O == null ? void 0 : O.length) === 0)
              return { value: void 0 };
            var j = O[0], V = null;
            O.length > 1 && (V = (l = n[T]) === null || l === void 0 ? void 0 : l.replace(j + ".", "")), f.listenerArray = f.listenerArray.filter(function(Y) {
              return Y.functionName !== j && Y.CMIElement !== V;
            });
          }, f = this, _ = 0; _ < n.length; _++) {
            var I = m(_);
            if (typeof I == "object")
              return I.value;
          }
        }, b.prototype.processListeners = function(a, u, l) {
          this.apiLog(a, l, C.LogLevelEnum.INFO, u);
          for (var n = 0; n < this.listenerArray.length; n++) {
            var m = this.listenerArray[n], f = m.functionName === a, _ = !!m.CMIElement, I = !1;
            u && m.CMIElement && m.CMIElement.substring(m.CMIElement.length - 1) === "*" ? I = u.indexOf(m.CMIElement.substring(0, m.CMIElement.length - 1)) === 0 : I = m.CMIElement === u, f && (!_ || I) && (this.apiLog("processListeners", "Processing listener: ".concat(m.functionName), C.LogLevelEnum.INFO, u), m.callback(u, l));
          }
        }, b.prototype.throwSCORMError = function(a, u) {
          u || (u = this.getLmsErrorMessageDetails(a)), this.apiLog("throwSCORMError", a + ": " + u, C.LogLevelEnum.ERROR), this.lastErrorCode = String(a);
        }, b.prototype.clearSCORMError = function(a) {
          a !== void 0 && a !== i.global_constants.SCORM_FALSE && (this.lastErrorCode = "0");
        }, b.prototype.loadFromFlattenedJSON = function(a, u) {
          var l = this;
          if (u || (u = ""), !this.isNotInitialized()) {
            console.error("loadFromFlattenedJSON can only be called before the call to lmsInitialize.");
            return;
          }
          function n(T, O, j) {
            var V = T.match(j), Y;
            if (V !== null && (Y = O.match(j)) !== null) {
              var W = Number(V[2]), H = Number(Y[2]);
              return W === H ? V[3] === "id" ? -1 : V[3] === "type" ? Y[3] === "id" ? 1 : -1 : 1 : W - H;
            }
            return null;
          }
          var m = /^(cmi\.interactions\.)(\d+)\.(.*)$/, f = /^(cmi\.objectives\.)(\d+)\.(.*)$/, _ = Object.keys(a).map(function(T) {
            return [String(T), a[T]];
          });
          _.sort(function(T, O) {
            var j = T[0];
            T[1];
            var V = O[0];
            O[1];
            var Y;
            return (Y = n(j, V, m)) !== null || (Y = n(j, V, f)) !== null ? Y : j < V ? -1 : j > V ? 1 : 0;
          });
          var I;
          _.forEach(function(T) {
            I = {}, I[T[0]] = T[1], l.loadFromJSON((0, o.unflatten)(I), u);
          });
        }, b.prototype.loadFromJSON = function(a, u) {
          if (u === void 0 && (u = ""), (!u || u === "") && !Object.hasOwnProperty.call(a, "cmi") && !Object.hasOwnProperty.call(a, "adl") && (u = "cmi"), !this.isNotInitialized()) {
            console.error("loadFromJSON can only be called before the call to lmsInitialize.");
            return;
          }
          u = u !== void 0 ? u : "cmi", this.startingData = a;
          for (var l in a)
            if ({}.hasOwnProperty.call(a, l) && a[l]) {
              var n = (u ? u + "." : "") + l, m = a[l];
              if (m.childArray)
                for (var f = 0; f < m.childArray.length; f++)
                  this.loadFromJSON(m.childArray[f], n + "." + f);
              else m.constructor === Object ? this.loadFromJSON(m, n) : this.setCMIValue(n, m);
            }
        }, b.prototype.renderCMIToJSONString = function() {
          var a = this.cmi;
          return this.settings.sendFullCommit ? JSON.stringify({ cmi: a }) : JSON.stringify({ cmi: a }, function(u, l) {
            return l === void 0 ? null : l;
          }, 2);
        }, b.prototype.renderCMIToJSONObject = function() {
          return JSON.parse(this.renderCMIToJSONString());
        }, b.prototype.processHttpRequest = function(a, u) {
          return (0, p.__awaiter)(this, arguments, void 0, function(l, n, m) {
            var f, _, I, T = this;
            return m === void 0 && (m = !1), (0, p.__generator)(this, function(O) {
              switch (O.label) {
                case 0:
                  return f = this, _ = {
                    result: i.global_constants.SCORM_FALSE,
                    errorCode: this.error_codes.GENERAL
                  }, m ? (n = this.settings.requestHandler(n), this.performFetch(l, n).then(function(j) {
                    return (0, p.__awaiter)(T, void 0, void 0, function() {
                      return (0, p.__generator)(this, function(V) {
                        switch (V.label) {
                          case 0:
                            return [4, this.transformResponse(j)];
                          case 1:
                            return V.sent(), [2];
                        }
                      });
                    });
                  }), [2, {
                    result: i.global_constants.SCORM_TRUE,
                    errorCode: 0
                  }]) : (I = function(j, V, Y) {
                    return (0, p.__awaiter)(T, void 0, void 0, function() {
                      var W, H, X;
                      return (0, p.__generator)(this, function(k) {
                        switch (k.label) {
                          case 0:
                            return k.trys.push([0, 2, , 3]), V = Y.requestHandler(V), [4, this.performFetch(j, V)];
                          case 1:
                            return W = k.sent(), [2, this.transformResponse(W)];
                          case 2:
                            return H = k.sent(), X = H instanceof Error ? H.message : String(H), this.apiLog("processHttpRequest", X, C.LogLevelEnum.ERROR), f.processListeners("CommitError"), [2, _];
                          case 3:
                            return [2];
                        }
                      });
                    });
                  }, [4, I(l, n, this.settings)]);
                case 1:
                  return [2, O.sent()];
              }
            });
          });
        }, b.prototype.scheduleCommit = function(a, u) {
          this._timeout || (this._timeout = new g(this, a, u), this.apiLog("scheduleCommit", "scheduled", C.LogLevelEnum.DEBUG, ""));
        }, b.prototype.clearScheduledCommit = function() {
          this._timeout && (this._timeout.cancel(), this._timeout = void 0, this.apiLog("clearScheduledCommit", "cleared", C.LogLevelEnum.DEBUG, ""));
        }, b.prototype._checkObjectHasProperty = function(a, u) {
          return Object.hasOwnProperty.call(a, u) || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(a), u) != null || u in a;
        }, b.prototype.handleValueAccessException = function(a, u) {
          return a instanceof M.ValidationError ? (this.lastErrorCode = String(a.errorCode), u = i.global_constants.SCORM_FALSE) : (a instanceof Error && a.message ? console.error(a.message) : console.error(a), this.throwSCORMError(this._error_codes.GENERAL)), u;
        }, b.prototype.getCommitObject = function(a) {
          var u = a || this.settings.alwaysSendTotalTime, l = this.settings.renderCommonCommitFields ? this.renderCommitObject(u) : this.renderCommitCMI(u);
          return [C.LogLevelEnum.DEBUG, "1", 1, "DEBUG"].includes(this.apiLogLevel) && (console.debug("Commit (terminated: " + (a ? "yes" : "no") + "): "), console.debug(l)), l;
        }, b.prototype.performFetch = function(a, u) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var l;
            return (0, p.__generator)(this, function(n) {
              return l = {
                method: "POST",
                mode: this.settings.fetchMode,
                body: u instanceof Array ? u.join("&") : JSON.stringify(u),
                headers: (0, p.__assign)((0, p.__assign)({}, this.settings.xhrHeaders), { "Content-Type": this.settings.commitRequestDataType }),
                keepalive: !0
              }, this.settings.xhrWithCredentials && (l = (0, p.__assign)((0, p.__assign)({}, l), { credentials: "include" })), [2, fetch(a, l)];
            });
          });
        }, b.prototype.transformResponse = function(a) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var u, l;
            return (0, p.__generator)(this, function(n) {
              switch (n.label) {
                case 0:
                  return typeof this.settings.responseHandler != "function" ? [3, 2] : [4, this.settings.responseHandler(a)];
                case 1:
                  return l = n.sent(), [3, 4];
                case 2:
                  return [4, a.json()];
                case 3:
                  l = n.sent(), n.label = 4;
                case 4:
                  return u = l, a.status >= 200 && a.status <= 299 && (u.result === !0 || u.result === i.global_constants.SCORM_TRUE) ? this.processListeners("CommitSuccess") : this.processListeners("CommitError"), [2, u];
              }
            });
          });
        }, b;
      }(), L = A;
    }
  ),
  /***/
  941: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        Scorm12API: function() {
          return (
            /* binding */
            a
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(989), M = c(864), i = c(340), o = c(797), C = c(176), w = c(833), g = c(331), A = c(56), L = c(429), b = c(417), a = function(u) {
        (0, p.__extends)(l, u);
        function l(n) {
          var m = this;
          return n && n.mastery_override === void 0 && (n.mastery_override = !1), m = u.call(this, o.scorm12_errors, n) || this, m.statusSetByModule = !1, m.cmi = new x.CMI(), m.nav = new g.NAV(), m.LMSInitialize = m.lmsInitialize, m.LMSFinish = m.lmsFinish, m.LMSGetValue = m.lmsGetValue, m.LMSSetValue = m.lmsSetValue, m.LMSCommit = m.lmsCommit, m.LMSGetLastError = m.lmsGetLastError, m.LMSGetErrorString = m.lmsGetErrorString, m.LMSGetDiagnostic = m.lmsGetDiagnostic, m;
        }
        return l.prototype.reset = function(n) {
          var m, f;
          this.commonReset(n), (m = this.cmi) === null || m === void 0 || m.reset(), (f = this.nav) === null || f === void 0 || f.reset();
        }, l.prototype.lmsInitialize = function() {
          return this.cmi.initialize(), this.cmi.core.lesson_status ? this.statusSetByModule = !0 : this.cmi.core.lesson_status = "not attempted", this.initialize("LMSInitialize", "LMS was already initialized!", "LMS is already finished!");
        }, l.prototype.lmsFinish = function() {
          var n = this;
          return function() {
            return (0, p.__awaiter)(n, void 0, void 0, function() {
              return (0, p.__generator)(this, function(m) {
                switch (m.label) {
                  case 0:
                    return [4, this.internalFinish()];
                  case 1:
                    return m.sent(), [2];
                }
              });
            });
          }(), i.global_constants.SCORM_TRUE;
        }, l.prototype.internalFinish = function() {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var n;
            return (0, p.__generator)(this, function(m) {
              switch (m.label) {
                case 0:
                  return [4, this.terminate("LMSFinish", !0)];
                case 1:
                  return n = m.sent(), n === i.global_constants.SCORM_TRUE && (this.nav.event !== "" ? this.nav.event === "continue" ? this.processListeners("SequenceNext") : this.processListeners("SequencePrevious") : this.settings.autoProgress && this.processListeners("SequenceNext")), [2, n];
              }
            });
          });
        }, l.prototype.lmsGetValue = function(n) {
          return this.getValue("LMSGetValue", !1, n);
        }, l.prototype.lmsSetValue = function(n, m) {
          return n === "cmi.core.lesson_status" && (this.statusSetByModule = !0), this.setValue("LMSSetValue", "LMSCommit", !1, n, m);
        }, l.prototype.lmsCommit = function() {
          var n = this;
          return this.settings.asyncCommit ? this.scheduleCommit(500, "LMSCommit") : function() {
            return (0, p.__awaiter)(n, void 0, void 0, function() {
              return (0, p.__generator)(this, function(m) {
                switch (m.label) {
                  case 0:
                    return [4, this.commit("LMSCommit", !1)];
                  case 1:
                    return m.sent(), [2];
                }
              });
            });
          }(), i.global_constants.SCORM_TRUE;
        }, l.prototype.lmsGetLastError = function() {
          return this.getLastError("LMSGetLastError");
        }, l.prototype.lmsGetErrorString = function(n) {
          return this.getErrorString("LMSGetErrorString", n);
        }, l.prototype.lmsGetDiagnostic = function(n) {
          return this.getDiagnostic("LMSGetDiagnostic", n);
        }, l.prototype.setCMIValue = function(n, m) {
          return this._commonSetCMIValue("LMSSetValue", !1, n, m);
        }, l.prototype.getCMIValue = function(n) {
          return this._commonGetCMIValue("getCMIValue", !1, n);
        }, l.prototype.getChildElement = function(n, m, f) {
          return (0, M.stringMatches)(n, "cmi\\.objectives\\.\\d+") ? new C.CMIObjectivesObject() : f && (0, M.stringMatches)(n, "cmi\\.interactions\\.\\d+\\.correct_responses\\.\\d+") ? new w.CMIInteractionsCorrectResponsesObject() : f && (0, M.stringMatches)(n, "cmi\\.interactions\\.\\d+\\.objectives\\.\\d+") ? new w.CMIInteractionsObjectivesObject() : !f && (0, M.stringMatches)(n, "cmi\\.interactions\\.\\d+") ? new w.CMIInteractionsObject() : null;
        }, l.prototype.validateCorrectResponse = function(n, m) {
        }, l.prototype.getLmsErrorMessageDetails = function(n, m) {
          var f, _, I = "No Error", T = "No Error";
          return n = String(n), i.scorm12_constants.error_descriptions[n] && (I = ((f = i.scorm12_constants.error_descriptions[n]) === null || f === void 0 ? void 0 : f.basicMessage) || "General Error", T = ((_ = i.scorm12_constants.error_descriptions[n]) === null || _ === void 0 ? void 0 : _.detailMessage) || ""), m ? T : I;
        }, l.prototype.replaceWithAnotherScormAPI = function(n) {
          this.cmi = n.cmi;
        }, l.prototype.renderCommitCMI = function(n) {
          var m = this.renderCMIToJSONObject();
          n && (m.cmi.core.total_time = this.cmi.getCurrentTotalTime());
          var f = [], _ = M.flatten(m);
          switch (this.settings.dataCommitFormat) {
            case "flattened":
              return M.flatten(m);
            case "params":
              for (var I in _)
                ({}).hasOwnProperty.call(_, I) && f.push("".concat(I, "=").concat(_[I]));
              return f;
            case "json":
            default:
              return m;
          }
        }, l.prototype.renderCommitObject = function(n) {
          var m = this.renderCommitCMI(n), f = this.cmi.getCurrentTotalTime(), _ = M.getTimeAsSeconds(f, b.scorm12_regex.CMITimespan), I = this.cmi.core.lesson_status, T = A.CompletionStatus.unknown, O = A.SuccessStatus.unknown;
          I && (T = I === "completed" || I === "passed" ? A.CompletionStatus.completed : A.CompletionStatus.incomplete, I === "passed" ? O = A.SuccessStatus.passed : I === "failed" && (O = A.SuccessStatus.failed));
          var j = this.cmi.core.score, V = {};
          j && (Number.isNaN(Number.parseFloat(j.raw)) || (V.raw = Number.parseFloat(j.raw)), Number.isNaN(Number.parseFloat(j.min)) || (V.min = Number.parseFloat(j.min)), Number.isNaN(Number.parseFloat(j.max)) || (V.max = Number.parseFloat(j.max)));
          var Y = {
            successStatus: O,
            completionStatus: T,
            runtimeData: m,
            totalTimeSeconds: _
          };
          return V && (Y.score = V), Y;
        }, l.prototype.storeData = function(n) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var m, f, _, I, T;
            return (0, p.__generator)(this, function(O) {
              switch (O.label) {
                case 0:
                  return n && (m = this.cmi.core.lesson_status, (!this.cmi.core.lesson_status || !this.statusSetByModule && this.cmi.core.lesson_status === "not attempted") && (this.cmi.core.lesson_status = "completed"), this.cmi.core.lesson_mode === "normal" ? this.cmi.core.credit === "credit" && this.settings.mastery_override && this.cmi.student_data.mastery_score !== "" && this.cmi.core.score.raw !== "" && (this.cmi.core.lesson_status = parseFloat(this.cmi.core.score.raw) >= parseFloat(this.cmi.student_data.mastery_score) ? "passed" : "failed") : this.cmi.core.lesson_mode === "browse" && (((T = (I = (_ = this.startingData) === null || _ === void 0 ? void 0 : _.cmi) === null || I === void 0 ? void 0 : I.core) === null || T === void 0 ? void 0 : T.lesson_status) || "") === "" && m === "not attempted" && (this.cmi.core.lesson_status = "browsed")), f = this.getCommitObject(n), typeof this.settings.lmsCommitUrl != "string" ? [3, 2] : [4, this.processHttpRequest(this.settings.lmsCommitUrl, f, n)];
                case 1:
                  return [2, O.sent()];
                case 2:
                  return [2, {
                    result: i.global_constants.SCORM_TRUE,
                    errorCode: 0
                  }];
              }
            });
          });
        }, l;
      }(L.default);
    }
  ),
  /***/
  809: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        Scorm2004API: function() {
          return (
            /* binding */
            E
          );
        }
      });
      var p = c(635), x = c(429), M = c(340), i = c(417), o = c(797), C = c(784), w = M.scorm2004_constants.error_descriptions, g = function(h) {
        (0, p.__extends)(r, h);
        function r(e) {
          var s = this, R, y, P, D;
          return {}.hasOwnProperty.call(w, String(e)) ? s = h.call(this, e, ((R = w[String(e)]) === null || R === void 0 ? void 0 : R.basicMessage) || "Unknown error", (y = w[String(e)]) === null || y === void 0 ? void 0 : y.detailMessage) || this : s = h.call(this, 101, ((P = w[101]) === null || P === void 0 ? void 0 : P.basicMessage) || "General error", (D = w[101]) === null || D === void 0 ? void 0 : D.detailMessage) || this, s;
        }
        return r;
      }(C.ValidationError), A = c(864), L = c(319), b = c(449);
      function a(h, r, e) {
        return (0, b.checkValidFormat)(h, r, o.scorm2004_errors.TYPE_MISMATCH, g, e);
      }
      function u(h, r) {
        return (0, b.checkValidRange)(h, r, o.scorm2004_errors.VALUE_OUT_OF_RANGE, g);
      }
      var l = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e.__children = M.scorm2004_constants.student_preference_children, e._audio_level = "1", e._language = "", e._delivery_speed = "1", e._audio_captioning = "0", e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(r.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(e) {
            throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "audio_level", {
          get: function() {
            return this._audio_level;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIDecimal) && u(e, i.scorm2004_regex.audio_range) && (this._audio_level = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "language", {
          get: function() {
            return this._language;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILang) && (this._language = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "delivery_speed", {
          get: function() {
            return this._delivery_speed;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIDecimal) && u(e, i.scorm2004_regex.speed_range) && (this._delivery_speed = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "audio_captioning", {
          get: function() {
            return this._audio_captioning;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMISInteger) && u(e, i.scorm2004_regex.text_range) && (this._audio_captioning = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            audio_level: this.audio_level,
            language: this.language,
            delivery_speed: this.delivery_speed,
            audio_captioning: this.audio_captioning
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), n = c(589), m = {
        "true-false": {
          format: "^true$|^false$",
          max: 1,
          delimiter: "",
          unique: !1
        },
        choice: {
          format: i.scorm2004_regex.CMILongIdentifier,
          max: 36,
          delimiter: "[,]",
          unique: !0
        },
        "fill-in": {
          format: i.scorm2004_regex.CMILangString250,
          max: 10,
          delimiter: "[,]",
          unique: !1
        },
        "long-fill-in": {
          format: i.scorm2004_regex.CMILangString4000,
          max: 1,
          delimiter: "",
          unique: !1
        },
        matching: {
          format: i.scorm2004_regex.CMIShortIdentifier,
          format2: i.scorm2004_regex.CMIShortIdentifier,
          max: 36,
          delimiter: "[,]",
          delimiter2: "[.]",
          unique: !1
        },
        performance: {
          format: "^$|" + i.scorm2004_regex.CMIShortIdentifier,
          format2: i.scorm2004_regex.CMIDecimal + "|^$|" + i.scorm2004_regex.CMIShortIdentifier,
          max: 250,
          delimiter: "[,]",
          delimiter2: "[.]",
          unique: !1
        },
        sequencing: {
          format: i.scorm2004_regex.CMIShortIdentifier,
          max: 36,
          delimiter: "[,]",
          unique: !1
        },
        likert: {
          format: i.scorm2004_regex.CMIShortIdentifier,
          max: 1,
          delimiter: "",
          unique: !1
        },
        numeric: {
          format: i.scorm2004_regex.CMIDecimal,
          max: 1,
          delimiter: "",
          unique: !1
        },
        other: {
          format: i.scorm2004_regex.CMIString4000,
          max: 1,
          delimiter: "",
          unique: !1
        }
      }, f = {
        "true-false": {
          max: 1,
          delimiter: "",
          unique: !1,
          duplicate: !1,
          format: "^true$|^false$",
          limit: 1
        },
        choice: {
          max: 36,
          delimiter: "[,]",
          unique: !0,
          duplicate: !1,
          format: i.scorm2004_regex.CMILongIdentifier
        },
        "fill-in": {
          max: 10,
          delimiter: "[,]",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMILangString250cr
        },
        "long-fill-in": {
          max: 1,
          delimiter: "",
          unique: !1,
          duplicate: !0,
          format: i.scorm2004_regex.CMILangString4000
        },
        matching: {
          max: 36,
          delimiter: "[,]",
          delimiter2: "[.]",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMIShortIdentifier,
          format2: i.scorm2004_regex.CMIShortIdentifier
        },
        performance: {
          max: 250,
          delimiter: "[,]",
          delimiter2: "[.]",
          delimiter3: "[:]",
          unique: !1,
          duplicate: !1,
          format: "^$|" + i.scorm2004_regex.CMIShortIdentifier,
          format2: i.scorm2004_regex.CMIDecimal + "|^$|" + i.scorm2004_regex.CMIShortIdentifier
        },
        sequencing: {
          max: 36,
          delimiter: "[,]",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMIShortIdentifier
        },
        likert: {
          max: 1,
          delimiter: "",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMIShortIdentifier,
          limit: 1
        },
        numeric: {
          max: 2,
          delimiter: "[:]",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMIDecimal,
          limit: 1
        },
        other: {
          max: 1,
          delimiter: "",
          unique: !1,
          duplicate: !1,
          format: i.scorm2004_regex.CMIString4000,
          limit: 1
        }
      }, _ = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          return h.call(this, {
            children: M.scorm2004_constants.interactions_children,
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g
          }) || this;
        }
        return r;
      }(n.CMIArray), I = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._id = "", e._type = "", e._timestamp = "", e._weighting = "", e._learner_response = "", e._result = "", e._latency = "", e._description = "", e.objectives = new n.CMIArray({
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g,
            children: M.scorm2004_constants.objectives_children
          }), e.correct_responses = new n.CMIArray({
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g,
            children: M.scorm2004_constants.correct_responses_children
          }), e;
        }
        return r.prototype.initialize = function() {
          var e, s;
          h.prototype.initialize.call(this), (e = this.objectives) === null || e === void 0 || e.initialize(), (s = this.correct_responses) === null || s === void 0 || s.initialize();
        }, r.prototype.reset = function() {
          this._initialized = !1, this._id = "", this._type = "", this._timestamp = "", this._weighting = "", this._learner_response = "", this._result = "", this._latency = "", this._description = "", this.objectives = new n.CMIArray({
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g,
            children: M.scorm2004_constants.objectives_children
          }), this.correct_responses = new n.CMIArray({
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g,
            children: M.scorm2004_constants.correct_responses_children
          });
        }, Object.defineProperty(r.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILongIdentifier) && (this._id = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "type", {
          get: function() {
            return this._type;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMIType) && (this._type = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "timestamp", {
          get: function() {
            return this._timestamp;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMITime) && (this._timestamp = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "weighting", {
          get: function() {
            return this._weighting;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMIDecimal) && (this._weighting = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "learner_response", {
          get: function() {
            return this._learner_response;
          },
          set: function(e) {
            var s, R, y, P;
            if (this.initialized && (this._type === "" || this._id === ""))
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            var D = [], z = m[this.type];
            if (z) {
              if (z != null && z.delimiter ? D = e.split(z.delimiter) : D[0] = e, D.length > 0 && D.length <= z.max)
                for (var U = new RegExp(z.format), G = 0; G < D.length; G++)
                  if (z != null && z.delimiter2) {
                    var K = (s = D[G]) === null || s === void 0 ? void 0 : s.split(z.delimiter2);
                    if ((K == null ? void 0 : K.length) === 2)
                      if (!((R = K[0]) === null || R === void 0) && R.match(U)) {
                        if (!z.format2 || !(!((y = K[1]) === null || y === void 0) && y.match(new RegExp(z.format2))))
                          throw new g(o.scorm2004_errors.TYPE_MISMATCH);
                      } else
                        throw new g(o.scorm2004_errors.TYPE_MISMATCH);
                    else
                      throw new g(o.scorm2004_errors.TYPE_MISMATCH);
                  } else if (!((P = D[G]) === null || P === void 0) && P.match(U)) {
                    if (D[G] !== "" && z.unique) {
                      for (var $ = 0; $ < G; $++)
                        if (D[G] === D[$])
                          throw new g(o.scorm2004_errors.TYPE_MISMATCH);
                    }
                  } else
                    throw new g(o.scorm2004_errors.TYPE_MISMATCH);
              else
                throw new g(o.scorm2004_errors.GENERAL_SET_FAILURE);
              this._learner_response = e;
            } else
              throw new g(o.scorm2004_errors.TYPE_MISMATCH);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "result", {
          get: function() {
            return this._result;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIResult) && (this._result = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "latency", {
          get: function() {
            return this._latency;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMITimespan) && (this._latency = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "description", {
          get: function() {
            return this._description;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMILangString250, !0) && (this._description = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            id: this.id,
            type: this.type,
            objectives: this.objectives,
            timestamp: this.timestamp,
            weighting: this.weighting,
            learner_response: this.learner_response,
            result: this.result,
            latency: this.latency,
            description: this.description,
            correct_responses: this.correct_responses
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), T = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._id = "", e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1, this._id = "";
        }, Object.defineProperty(r.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILongIdentifier) && (this._id = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            id: this.id
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), O = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._pattern = "", e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1, this._pattern = "";
        }, Object.defineProperty(r.prototype, "pattern", {
          get: function() {
            return this._pattern;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIFeedback) && (this._pattern = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            pattern: this.pattern
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), j = c(434), V = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this, {
            score_children: M.scorm2004_constants.score_children,
            max: "",
            invalidErrorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            invalidTypeCode: o.scorm2004_errors.TYPE_MISMATCH,
            invalidRangeCode: o.scorm2004_errors.VALUE_OUT_OF_RANGE,
            decimalRegex: i.scorm2004_regex.CMIDecimal,
            errorClass: g
          }) || this;
          return e._scaled = "", e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1, this._scaled = "", this._raw = "", this._min = "", this._max = "";
        }, Object.defineProperty(r.prototype, "scaled", {
          get: function() {
            return this._scaled;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIDecimal) && u(e, i.scorm2004_regex.scaled_range) && (this._scaled = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            scaled: this.scaled,
            raw: this.raw,
            min: this.min,
            max: this.max
          };
          return delete this.jsonString, e;
        }, r;
      }(j.CMIScore), Y = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          return h.call(this, {
            children: M.scorm2004_constants.comments_children,
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g
          }) || this;
        }
        return r;
      }(n.CMIArray), W = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          return h.call(this, {
            children: M.scorm2004_constants.comments_children,
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g
          }) || this;
        }
        return r;
      }(n.CMIArray), H = function(h) {
        (0, p.__extends)(r, h);
        function r(e) {
          e === void 0 && (e = !1);
          var s = h.call(this) || this;
          return s._comment = "", s._location = "", s._timestamp = "", s._comment = "", s._location = "", s._timestamp = "", s._readOnlyAfterInit = e, s;
        }
        return r.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(r.prototype, "comment", {
          get: function() {
            return this._comment;
          },
          set: function(e) {
            if (this.initialized && this._readOnlyAfterInit)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            a(e, i.scorm2004_regex.CMILangString4000, !0) && (this._comment = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "location", {
          get: function() {
            return this._location;
          },
          set: function(e) {
            if (this.initialized && this._readOnlyAfterInit)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            a(e, i.scorm2004_regex.CMIString250) && (this._location = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "timestamp", {
          get: function() {
            return this._timestamp;
          },
          set: function(e) {
            if (this.initialized && this._readOnlyAfterInit)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            a(e, i.scorm2004_regex.CMITime) && (this._timestamp = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            comment: this.comment,
            location: this.location,
            timestamp: this.timestamp
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), X = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          return h.call(this, {
            children: M.scorm2004_constants.objectives_children,
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g
          }) || this;
        }
        return r.prototype.findObjectiveById = function(e) {
          return this.childArray.find(function(s) {
            return s.id === e;
          });
        }, r.prototype.findObjectiveByIndex = function(e) {
          return this.childArray[e];
        }, r.prototype.setObjectiveByIndex = function(e, s) {
          this.childArray[e] = s;
        }, r;
      }(n.CMIArray), k = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._id = "", e._success_status = "unknown", e._completion_status = "unknown", e._progress_measure = "", e._description = "", e.score = new V(), e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1;
        }, r.prototype.initialize = function() {
          var e;
          h.prototype.initialize.call(this), (e = this.score) === null || e === void 0 || e.initialize();
        }, Object.defineProperty(r.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILongIdentifier) && (this._id = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "success_status", {
          get: function() {
            return this._success_status;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMISStatus) && (this._success_status = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "completion_status", {
          get: function() {
            return this._completion_status;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMICStatus) && (this._completion_status = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "progress_measure", {
          get: function() {
            return this._progress_measure;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMIDecimal) && u(e, i.scorm2004_regex.progress_range) && (this._progress_measure = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "description", {
          get: function() {
            return this._description;
          },
          set: function(e) {
            if (this.initialized && this._id === "")
              throw new g(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            a(e, i.scorm2004_regex.CMILangString250, !0) && (this._description = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            id: this.id,
            success_status: this.success_status,
            completion_status: this.completion_status,
            progress_measure: this.progress_measure,
            description: this.description,
            score: this.score
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), ee = function(h) {
        (0, p.__extends)(r, h);
        function r(e) {
          e === void 0 && (e = !1);
          var s = h.call(this) || this;
          return s.__version = "1.0", s.__children = M.scorm2004_constants.cmi_children, s._completion_status = "unknown", s._completion_threshold = "", s._credit = "credit", s._entry = "", s._exit = "", s._launch_data = "", s._learner_id = "", s._learner_name = "", s._location = "", s._max_time_allowed = "", s._mode = "normal", s._progress_measure = "", s._scaled_passing_score = "", s._session_time = "PT0H0M0S", s._success_status = "unknown", s._suspend_data = "", s._time_limit_action = "continue,no message", s._total_time = "", s.learner_preference = new l(), s.score = new V(), s.comments_from_learner = new W(), s.comments_from_lms = new Y(), s.interactions = new _(), s.objectives = new X(), e && s.initialize(), s;
        }
        return r.prototype.initialize = function() {
          var e, s, R, y, P, D;
          h.prototype.initialize.call(this), (e = this.learner_preference) === null || e === void 0 || e.initialize(), (s = this.score) === null || s === void 0 || s.initialize(), (R = this.comments_from_learner) === null || R === void 0 || R.initialize(), (y = this.comments_from_lms) === null || y === void 0 || y.initialize(), (P = this.interactions) === null || P === void 0 || P.initialize(), (D = this.objectives) === null || D === void 0 || D.initialize();
        }, r.prototype.reset = function() {
          var e, s, R, y, P, D;
          this._initialized = !1, this._completion_status = "incomplete", this._exit = "", this._session_time = "PT0H0M0S", this._progress_measure = "", this._location = "", (e = this.objectives) === null || e === void 0 || e.reset(!1), (s = this.interactions) === null || s === void 0 || s.reset(!0), (R = this.score) === null || R === void 0 || R.reset(), (y = this.comments_from_learner) === null || y === void 0 || y.reset(), (P = this.comments_from_lms) === null || P === void 0 || P.reset(), (D = this.learner_preference) === null || D === void 0 || D.reset();
        }, Object.defineProperty(r.prototype, "_version", {
          get: function() {
            return this.__version;
          },
          set: function(e) {
            throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(e) {
            throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "completion_status", {
          get: function() {
            return this._completion_status;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMICStatus) && (this._completion_status = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "completion_threshold", {
          get: function() {
            return this._completion_threshold;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._completion_threshold = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "credit", {
          get: function() {
            return this._credit;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._credit = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "entry", {
          get: function() {
            return this._entry;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._entry = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "exit", {
          get: function() {
            if (!this.jsonString)
              throw new g(o.scorm2004_errors.WRITE_ONLY_ELEMENT);
            return this._exit;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIExit, !0) && (this._exit = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "launch_data", {
          get: function() {
            return this._launch_data;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._launch_data = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "learner_id", {
          get: function() {
            return this._learner_id;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._learner_id = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "learner_name", {
          get: function() {
            return this._learner_name;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._learner_name = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "location", {
          get: function() {
            return this._location;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIString1000) && (this._location = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "max_time_allowed", {
          get: function() {
            return this._max_time_allowed;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._max_time_allowed = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "mode", {
          get: function() {
            return this._mode;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._mode = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "progress_measure", {
          get: function() {
            return this._progress_measure;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIDecimal) && u(e, i.scorm2004_regex.progress_range) && (this._progress_measure = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "scaled_passing_score", {
          get: function() {
            return this._scaled_passing_score;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._scaled_passing_score = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "session_time", {
          get: function() {
            if (!this.jsonString)
              throw new g(o.scorm2004_errors.WRITE_ONLY_ELEMENT);
            return this._session_time;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMITimespan) && (this._session_time = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "success_status", {
          get: function() {
            return this._success_status;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMISStatus) && (this._success_status = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "suspend_data", {
          get: function() {
            return this._suspend_data;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMIString64000, !0) && (this._suspend_data = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "time_limit_action", {
          get: function() {
            return this._time_limit_action;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._time_limit_action = e;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "total_time", {
          get: function() {
            return this._total_time;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            this._total_time = e;
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.getCurrentTotalTime = function() {
          var e = this._session_time, s = this.start_time;
          if (typeof s < "u" && s !== null) {
            var R = (/* @__PURE__ */ new Date()).getTime() - s;
            e = A.getSecondsAsISODuration(R / 1e3);
          }
          return A.addTwoDurations(this._total_time, e, i.scorm2004_regex.CMITimespan);
        }, r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            comments_from_learner: this.comments_from_learner,
            comments_from_lms: this.comments_from_lms,
            completion_status: this.completion_status,
            completion_threshold: this.completion_threshold,
            credit: this.credit,
            entry: this.entry,
            exit: this.exit,
            interactions: this.interactions,
            launch_data: this.launch_data,
            learner_id: this.learner_id,
            learner_name: this.learner_name,
            learner_preference: this.learner_preference,
            location: this.location,
            max_time_allowed: this.max_time_allowed,
            mode: this.mode,
            objectives: this.objectives,
            progress_measure: this.progress_measure,
            scaled_passing_score: this.scaled_passing_score,
            score: this.score,
            session_time: this.session_time,
            success_status: this.success_status,
            suspend_data: this.suspend_data,
            time_limit_action: this.time_limit_action
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseRootCMI), te = [
        "aa",
        "ab",
        "ae",
        "af",
        "ak",
        "am",
        "an",
        "ar",
        "as",
        "av",
        "ay",
        "az",
        "ba",
        "be",
        "bg",
        "bh",
        "bi",
        "bm",
        "bn",
        "bo",
        "br",
        "bs",
        "ca",
        "ce",
        "ch",
        "co",
        "cr",
        "cs",
        "cu",
        "cv",
        "cy",
        "da",
        "de",
        "dv",
        "dz",
        "ee",
        "el",
        "en",
        "eo",
        "es",
        "et",
        "eu",
        "fa",
        "ff",
        "fi",
        "fj",
        "fo",
        "fr",
        "fy",
        "ga",
        "gd",
        "gl",
        "gn",
        "gu",
        "gv",
        "ha",
        "he",
        "hi",
        "ho",
        "hr",
        "ht",
        "hu",
        "hy",
        "hz",
        "ia",
        "id",
        "ie",
        "ig",
        "ii",
        "ik",
        "io",
        "is",
        "it",
        "iu",
        "ja",
        "jv",
        "ka",
        "kg",
        "ki",
        "kj",
        "kk",
        "kl",
        "km",
        "kn",
        "ko",
        "kr",
        "ks",
        "ku",
        "kv",
        "kw",
        "ky",
        "la",
        "lb",
        "lg",
        "li",
        "ln",
        "lo",
        "lt",
        "lu",
        "lv",
        "mg",
        "mh",
        "mi",
        "mk",
        "ml",
        "mn",
        "mo",
        "mr",
        "ms",
        "mt",
        "my",
        "na",
        "nb",
        "nd",
        "ne",
        "ng",
        "nl",
        "nn",
        "no",
        "nr",
        "nv",
        "ny",
        "oc",
        "oj",
        "om",
        "or",
        "os",
        "pa",
        "pi",
        "pl",
        "ps",
        "pt",
        "qu",
        "rm",
        "rn",
        "ro",
        "ru",
        "rw",
        "sa",
        "sc",
        "sd",
        "se",
        "sg",
        "sh",
        "si",
        "sk",
        "sl",
        "sm",
        "sn",
        "so",
        "sq",
        "sr",
        "ss",
        "st",
        "su",
        "sv",
        "sw",
        "ta",
        "te",
        "tg",
        "th",
        "ti",
        "tk",
        "tl",
        "tn",
        "to",
        "tr",
        "ts",
        "tt",
        "tw",
        "ty",
        "ug",
        "uk",
        "ur",
        "uz",
        "ve",
        "vi",
        "vo",
        "wa",
        "wo",
        "xh",
        "yi",
        "yo",
        "za",
        "zh",
        "zu",
        "aar",
        "abk",
        "ave",
        "afr",
        "aka",
        "amh",
        "arg",
        "ara",
        "asm",
        "ava",
        "aym",
        "aze",
        "bak",
        "bel",
        "bul",
        "bih",
        "bis",
        "bam",
        "ben",
        "tib",
        "bod",
        "bre",
        "bos",
        "cat",
        "che",
        "cha",
        "cos",
        "cre",
        "cze",
        "ces",
        "chu",
        "chv",
        "wel",
        "cym",
        "dan",
        "ger",
        "deu",
        "div",
        "dzo",
        "ewe",
        "gre",
        "ell",
        "eng",
        "epo",
        "spa",
        "est",
        "baq",
        "eus",
        "per",
        "fas",
        "ful",
        "fin",
        "fij",
        "fao",
        "fre",
        "fra",
        "fry",
        "gle",
        "gla",
        "glg",
        "grn",
        "guj",
        "glv",
        "hau",
        "heb",
        "hin",
        "hmo",
        "hrv",
        "hat",
        "hun",
        "arm",
        "hye",
        "her",
        "ina",
        "ind",
        "ile",
        "ibo",
        "iii",
        "ipk",
        "ido",
        "ice",
        "isl",
        "ita",
        "iku",
        "jpn",
        "jav",
        "geo",
        "kat",
        "kon",
        "kik",
        "kua",
        "kaz",
        "kal",
        "khm",
        "kan",
        "kor",
        "kau",
        "kas",
        "kur",
        "kom",
        "cor",
        "kir",
        "lat",
        "ltz",
        "lug",
        "lim",
        "lin",
        "lao",
        "lit",
        "lub",
        "lav",
        "mlg",
        "mah",
        "mao",
        "mri",
        "mac",
        "mkd",
        "mal",
        "mon",
        "mol",
        "mar",
        "may",
        "msa",
        "mlt",
        "bur",
        "mya",
        "nau",
        "nob",
        "nde",
        "nep",
        "ndo",
        "dut",
        "nld",
        "nno",
        "nor",
        "nbl",
        "nav",
        "nya",
        "oci",
        "oji",
        "orm",
        "ori",
        "oss",
        "pan",
        "pli",
        "pol",
        "pus",
        "por",
        "que",
        "roh",
        "run",
        "rum",
        "ron",
        "rus",
        "kin",
        "san",
        "srd",
        "snd",
        "sme",
        "sag",
        "slo",
        "sin",
        "slk",
        "slv",
        "smo",
        "sna",
        "som",
        "alb",
        "sqi",
        "srp",
        "ssw",
        "sot",
        "sun",
        "swe",
        "swa",
        "tam",
        "tel",
        "tgk",
        "tha",
        "tir",
        "tuk",
        "tgl",
        "tsn",
        "ton",
        "tur",
        "tso",
        "tat",
        "twi",
        "tah",
        "uig",
        "ukr",
        "urd",
        "uzb",
        "ven",
        "vie",
        "vol",
        "wln",
        "wol",
        "xho",
        "yid",
        "yor",
        "zha",
        "chi",
        "zho",
        "zul"
      ], q = te, J = c(56), F = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e.data = new t(), e.nav = new S(), e.data = new t(), e;
        }
        return r.prototype.initialize = function() {
          var e;
          h.prototype.initialize.call(this), (e = this.nav) === null || e === void 0 || e.initialize();
        }, r.prototype.reset = function() {
          var e;
          this._initialized = !1, (e = this.nav) === null || e === void 0 || e.reset();
        }, r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            nav: this.nav,
            data: this.data
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), S = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._request = "_none_", e.request_valid = new v(), e;
        }
        return r.prototype.initialize = function() {
          var e;
          h.prototype.initialize.call(this), (e = this.request_valid) === null || e === void 0 || e.initialize();
        }, r.prototype.reset = function() {
          var e;
          this._initialized = !1, this._request = "_none_", (e = this.request_valid) === null || e === void 0 || e.reset();
        }, Object.defineProperty(r.prototype, "request", {
          get: function() {
            return this._request;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.NAVEvent) && (this._request = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            request: this.request
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), t = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          return h.call(this, {
            children: M.scorm2004_constants.adl_data_children,
            errorCode: o.scorm2004_errors.READ_ONLY_ELEMENT,
            errorClass: g
          }) || this;
        }
        return r;
      }(n.CMIArray), d = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._id = "", e._store = "", e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(r.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILongIdentifier) && (this._id = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "store", {
          get: function() {
            return this._store;
          },
          set: function(e) {
            a(e, i.scorm2004_regex.CMILangString4000) && (this._store = e);
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            id: this._id,
            store: this._store
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), v = function(h) {
        (0, p.__extends)(r, h);
        function r() {
          var e = h.call(this) || this;
          return e._continue = "unknown", e._previous = "unknown", e._choice = {}, e._jump = {}, e;
        }
        return r.prototype.reset = function() {
          this._initialized = !1, this._continue = "unknown", this._previous = "unknown";
        }, Object.defineProperty(r.prototype, "continue", {
          get: function() {
            return this._continue;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            a(e, i.scorm2004_regex.NAVBoolean) && (this._continue = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "previous", {
          get: function() {
            return this._previous;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            a(e, i.scorm2004_regex.NAVBoolean) && (this._previous = e);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "choice", {
          get: function() {
            return this._choice;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            if (typeof e != "object")
              throw new g(o.scorm2004_errors.TYPE_MISMATCH);
            for (var s in e)
              if ({}.hasOwnProperty.call(e, s) && e[s] !== void 0 && a(s, i.scorm2004_regex.NAVTarget)) {
                var R = e[s];
                typeof R == "string" && a(R, i.scorm2004_regex.NAVBoolean) ? this._choice[s] = J.NAVBoolean[R] : Object.values(J.NAVBoolean).includes(R) && (this._choice[s] = R);
              }
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "jump", {
          get: function() {
            return this._jump;
          },
          set: function(e) {
            if (this.initialized)
              throw new g(o.scorm2004_errors.READ_ONLY_ELEMENT);
            if (typeof e != "object")
              throw new g(o.scorm2004_errors.TYPE_MISMATCH);
            for (var s in e)
              if ({}.hasOwnProperty.call(e, s) && e[s] !== void 0 && a(s, i.scorm2004_regex.NAVTarget)) {
                var R = e[s];
                typeof R == "string" && a(R, i.scorm2004_regex.NAVBoolean) ? this._jump[s] = J.NAVBoolean[R] : Object.values(J.NAVBoolean).includes(R) && (this._jump[s] = R);
              }
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.toJSON = function() {
          this.jsonString = !0;
          var e = {
            previous: this._previous,
            continue: this._continue,
            choice: this._choice,
            jump: this._jump
          };
          return delete this.jsonString, e;
        }, r;
      }(L.BaseCMI), E = function(h) {
        (0, p.__extends)(r, h);
        function r(e) {
          var s = this;
          return e && e.mastery_override === void 0 && (e.mastery_override = !1), s = h.call(this, o.scorm2004_errors, e) || this, s._version = "1.0", s._globalObjectives = [], s.cmi = new ee(), s.adl = new F(), s.Initialize = s.lmsInitialize, s.Terminate = s.lmsFinish, s.GetValue = s.lmsGetValue, s.SetValue = s.lmsSetValue, s.Commit = s.lmsCommit, s.GetLastError = s.lmsGetLastError, s.GetErrorString = s.lmsGetErrorString, s.GetDiagnostic = s.lmsGetDiagnostic, s;
        }
        return r.prototype.reset = function(e) {
          var s, R;
          this.commonReset(e), (s = this.cmi) === null || s === void 0 || s.reset(), (R = this.adl) === null || R === void 0 || R.reset();
        }, Object.defineProperty(r.prototype, "version", {
          get: function() {
            return this._version;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(r.prototype, "globalObjectives", {
          get: function() {
            return this._globalObjectives;
          },
          enumerable: !1,
          configurable: !0
        }), r.prototype.lmsInitialize = function() {
          return this.cmi.initialize(), this.initialize("Initialize");
        }, r.prototype.lmsFinish = function() {
          var e = this;
          return function() {
            return (0, p.__awaiter)(e, void 0, void 0, function() {
              return (0, p.__generator)(this, function(s) {
                switch (s.label) {
                  case 0:
                    return [4, this.internalFinish()];
                  case 1:
                    return s.sent(), [2];
                }
              });
            });
          }(), M.global_constants.SCORM_TRUE;
        }, r.prototype.internalFinish = function() {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var e, s, R, y, P, D, z, U, G, K, $;
            return (0, p.__generator)(this, function(Z) {
              switch (Z.label) {
                case 0:
                  return [4, this.terminate("Terminate", !0)];
                case 1:
                  return e = Z.sent(), e === M.global_constants.SCORM_TRUE && (this.adl.nav.request !== "_none_" ? (s = {
                    continue: "SequenceNext",
                    previous: "SequencePrevious",
                    choice: "SequenceChoice",
                    jump: "SequenceJump",
                    exit: "SequenceExit",
                    exitAll: "SequenceExitAll",
                    abandon: "SequenceAbandon",
                    abandonAll: "SequenceAbandonAll"
                  }, R = this.adl.nav.request, y = new RegExp(i.scorm2004_regex.NAVEvent), P = R.match(y), D = "", P && (!((U = P.groups) === null || U === void 0) && U.choice_target ? (D = (G = P.groups) === null || G === void 0 ? void 0 : G.choice_target, R = "choice") : !((K = P.groups) === null || K === void 0) && K.jump_target && (D = ($ = P.groups) === null || $ === void 0 ? void 0 : $.jump_target, R = "jump")), z = s[R], z && this.processListeners(z, "adl.nav.request", D)) : this.settings.autoProgress && this.processListeners("SequenceNext")), [2, e];
              }
            });
          });
        }, r.prototype.lmsGetValue = function(e) {
          var s, R, y = "^adl\\.nav\\.request_valid\\.(choice|jump)\\.{target=\\S{0,}([a-zA-Z0-9-_]+)}$";
          if ((0, A.stringMatches)(e, y)) {
            var P = e.match(y);
            if (P) {
              var D = P[1], z = (s = P[2]) === null || s === void 0 ? void 0 : s.replace("{target=", "").replace("}", "");
              if (z && (D === "choice" || D === "jump"))
                return this.settings.scoItemIdValidator ? String(this.settings.scoItemIdValidator(z)) : this.settings.scoItemIds ? String((R = this.settings.scoItemIds) === null || R === void 0 ? void 0 : R.includes(z)) : String(D);
            }
          }
          return this.getValue("GetValue", !0, e);
        }, r.prototype.lmsSetValue = function(e, s) {
          return this.setValue("SetValue", "Commit", !0, e, s);
        }, r.prototype.lmsCommit = function() {
          var e = this;
          return this.settings.asyncCommit ? this.scheduleCommit(500, "LMSCommit") : function() {
            return (0, p.__awaiter)(e, void 0, void 0, function() {
              return (0, p.__generator)(this, function(s) {
                switch (s.label) {
                  case 0:
                    return [4, this.commit("LMSCommit", !1)];
                  case 1:
                    return s.sent(), [2];
                }
              });
            });
          }(), M.global_constants.SCORM_TRUE;
        }, r.prototype.lmsGetLastError = function() {
          return this.getLastError("GetLastError");
        }, r.prototype.lmsGetErrorString = function(e) {
          return this.getErrorString("GetErrorString", e);
        }, r.prototype.lmsGetDiagnostic = function(e) {
          return this.getDiagnostic("GetDiagnostic", e);
        }, r.prototype.setCMIValue = function(e, s) {
          var R;
          if ((0, A.stringMatches)(e, "cmi\\.objectives\\.\\d+")) {
            var y = e.split("."), P = Number(y[2]), D = "cmi.objectives.".concat(P), z, U = (0, A.stringMatches)(e, "cmi\\.objectives\\.\\d+\\.id");
            if (U)
              z = s;
            else {
              var G = this.cmi.objectives.findObjectiveByIndex(P);
              z = G ? G.id : void 0;
            }
            var K = z && ((R = this.settings.globalObjectiveIds) === null || R === void 0 ? void 0 : R.includes(z));
            if (K) {
              var $ = this._globalObjectives.findIndex(function(ce) {
                return ce.id === z;
              });
              if ($ === -1) {
                $ = this._globalObjectives.length;
                var Z = new k();
                Z.id = z, this._globalObjectives.push(Z);
              }
              var ae = e.replace(D, "_globalObjectives.".concat($));
              this._commonSetCMIValue("SetGlobalObjectiveValue", !0, ae, s);
            }
          }
          return this._commonSetCMIValue("SetValue", !0, e, s);
        }, r.prototype.getChildElement = function(e, s, R) {
          if ((0, A.stringMatches)(e, "cmi\\.objectives\\.\\d+"))
            return new k();
          if (R) {
            if ((0, A.stringMatches)(e, "cmi\\.interactions\\.\\d+\\.correct_responses\\.\\d+"))
              return this.createCorrectResponsesObject(e, s);
            if ((0, A.stringMatches)(e, "cmi\\.interactions\\.\\d+\\.objectives\\.\\d+"))
              return new T();
          } else if ((0, A.stringMatches)(e, "cmi\\.interactions\\.\\d+"))
            return new I();
          return (0, A.stringMatches)(e, "cmi\\.comments_from_learner\\.\\d+") ? new H() : (0, A.stringMatches)(e, "cmi\\.comments_from_lms\\.\\d+") ? new H(!0) : (0, A.stringMatches)(e, "adl\\.data\\.\\d+") ? new d() : null;
        }, r.prototype.createCorrectResponsesObject = function(e, s) {
          var R = e.split("."), y = Number(R[2]), P = this.cmi.interactions.childArray[y];
          if (this.isInitialized())
            if (!P.type)
              this.throwSCORMError(o.scorm2004_errors.DEPENDENCY_NOT_ESTABLISHED);
            else {
              this.checkDuplicateChoiceResponse(P, s);
              var D = f[P.type];
              D ? this.checkValidResponseType(D, s, P.type) : this.throwSCORMError(o.scorm2004_errors.GENERAL_SET_FAILURE, "Incorrect Response Type: " + P.type);
            }
          return this.lastErrorCode === "0" ? new O() : null;
        }, r.prototype.checkValidResponseType = function(e, s, R) {
          var y = [];
          e != null && e.delimiter ? y = String(s).split(e.delimiter) : y[0] = s, y.length > 0 && y.length <= e.max ? this.checkCorrectResponseValue(R, y, s) : y.length > e.max && this.throwSCORMError(o.scorm2004_errors.GENERAL_SET_FAILURE, "Data Model Element Pattern Too Long");
        }, r.prototype.checkDuplicateChoiceResponse = function(e, s) {
          var R = e.correct_responses._count;
          if (e.type === "choice")
            for (var y = 0; y < R && this.lastErrorCode === "0"; y++) {
              var P = e.correct_responses.childArray[y];
              P.pattern === s && this.throwSCORMError(o.scorm2004_errors.GENERAL_SET_FAILURE);
            }
        }, r.prototype.validateCorrectResponse = function(e, s) {
          var R = e.split("."), y = Number(R[2]), P = Number(R[4]), D = this.cmi.interactions.childArray[y], z = D.correct_responses._count;
          this.checkDuplicateChoiceResponse(D, s);
          var U = f[D.type];
          typeof U < "u" && (typeof U.limit > "u" || z <= U.limit) ? (this.checkValidResponseType(U, s, D.type), this.lastErrorCode === "0" && (!U.duplicate || !this.checkDuplicatedPattern(D.correct_responses, P, s)) || this.lastErrorCode === "0" && s === "" || this.lastErrorCode === "0" && this.throwSCORMError(o.scorm2004_errors.GENERAL_SET_FAILURE, "Data Model Element Pattern Already Exists")) : this.throwSCORMError(o.scorm2004_errors.GENERAL_SET_FAILURE, "Data Model Element Collection Limit Reached");
        }, r.prototype.getCMIValue = function(e) {
          return this._commonGetCMIValue("GetValue", !0, e);
        }, r.prototype.getLmsErrorMessageDetails = function(e, s) {
          var R, y, P = "", D = "";
          return e = String(e), M.scorm2004_constants.error_descriptions[e] && (P = ((R = M.scorm2004_constants.error_descriptions[e]) === null || R === void 0 ? void 0 : R.basicMessage) || "Unknown Error", D = ((y = M.scorm2004_constants.error_descriptions[e]) === null || y === void 0 ? void 0 : y.detailMessage) || ""), s ? D : P;
        }, r.prototype.checkDuplicatedPattern = function(e, s, R) {
          for (var y = !1, P = e._count, D = 0; D < P && !y; D++)
            D !== s && e.childArray[D] === R && (y = !0);
          return y;
        }, r.prototype.checkCorrectResponseValue = function(e, s, R) {
          for (var y = f[e], P = new RegExp((y == null ? void 0 : y.format) || ".*"), D = 0; D < s.length && this.lastErrorCode === "0"; D++)
            if (e.match("^(fill-in|long-fill-in|matching|performance|sequencing)$") && (s[D] = this.removeCorrectResponsePrefixes(s[D])), y != null && y.delimiter2) {
              var z = s[D].split(y.delimiter2);
              if (z.length === 2) {
                var U = z[0].match(P);
                U ? (!y.format2 || !z[1].match(new RegExp(y.format2))) && this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH) : this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH);
              } else
                this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH);
            } else {
              var U = s[D].match(P);
              if (!U && R !== "" || !U && e === "true-false")
                this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH);
              else if (e === "numeric" && s.length > 1)
                Number(s[0]) > Number(s[1]) && this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH);
              else if (s[D] !== "" && (y != null && y.unique))
                for (var G = 0; G < D && this.lastErrorCode === "0"; G++)
                  s[D] === s[G] && this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH);
            }
        }, r.prototype.removeCorrectResponsePrefixes = function(e) {
          for (var s, R = !1, y = !1, P = !1, D = new RegExp("^({(lang|case_matters|order_matters)=([^}]+)})"), z = e.match(D), U = null; z; ) {
            switch (z[2]) {
              case "lang":
                if (U = e.match(i.scorm2004_regex.CMILangcr), U) {
                  var G = U[3];
                  G !== void 0 && G.length > 0 && (q.includes(G.toLowerCase()) || this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH));
                }
                P = !0;
                break;
              case "case_matters":
                !P && !R && !y && z[3] !== "true" && z[3] !== "false" && this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH), y = !0;
                break;
              case "order_matters":
                !y && !P && !R && z[3] !== "true" && z[3] !== "false" && this.throwSCORMError(o.scorm2004_errors.TYPE_MISMATCH), R = !0;
                break;
            }
            e = e.substring(((s = z[1]) === null || s === void 0 ? void 0 : s.length) || 0), z = e.match(D);
          }
          return e;
        }, r.prototype.replaceWithAnotherScormAPI = function(e) {
          this.cmi = e.cmi, this.adl = e.adl;
        }, r.prototype.renderCommitCMI = function(e) {
          var s = this.renderCMIToJSONObject();
          e && (s.cmi.total_time = this.cmi.getCurrentTotalTime());
          var R = [], y = A.flatten(s);
          switch (this.settings.dataCommitFormat) {
            case "flattened":
              return A.flatten(s);
            case "params":
              for (var P in y)
                ({}).hasOwnProperty.call(y, P) && R.push("".concat(P, "=").concat(y[P]));
              return R;
            case "json":
            default:
              return s;
          }
        }, r.prototype.renderCommitObject = function(e) {
          var s = this.renderCommitCMI(e), R = this.cmi.getCurrentTotalTime(), y = A.getDurationAsSeconds(R, i.scorm2004_regex.CMITimespan), P = J.CompletionStatus.unknown, D = J.SuccessStatus.unknown;
          this.cmi.completion_status && (this.cmi.completion_status === "completed" ? P = J.CompletionStatus.completed : this.cmi.completion_status === "incomplete" && (P = J.CompletionStatus.incomplete)), this.cmi.success_status && (this.cmi.success_status === "passed" ? D = J.SuccessStatus.passed : this.cmi.success_status === "failed" && (D = J.SuccessStatus.failed));
          var z = this.cmi.score, U = {};
          z && (Number.isNaN(Number.parseFloat(z.raw)) || (U.raw = Number.parseFloat(z.raw)), Number.isNaN(Number.parseFloat(z.min)) || (U.min = Number.parseFloat(z.min)), Number.isNaN(Number.parseFloat(z.max)) || (U.max = Number.parseFloat(z.max)), Number.isNaN(Number.parseFloat(z.scaled)) || (U.scaled = Number.parseFloat(z.scaled)));
          var G = {
            completionStatus: P,
            successStatus: D,
            totalTimeSeconds: y,
            runtimeData: s
          };
          return U && (G.score = U), G;
        }, r.prototype.storeData = function(e) {
          return (0, p.__awaiter)(this, void 0, void 0, function() {
            var s, R, y, P, D, z;
            return (0, p.__generator)(this, function(U) {
              switch (U.label) {
                case 0:
                  return e && this.cmi.mode === "normal" && this.cmi.credit === "credit" && (this.cmi.completion_threshold && this.cmi.progress_measure && (this.cmi.progress_measure >= this.cmi.completion_threshold ? this.cmi.completion_status = "completed" : this.cmi.completion_status = "incomplete"), this.cmi.scaled_passing_score && this.cmi.score.scaled && (this.cmi.score.scaled >= this.cmi.scaled_passing_score ? this.cmi.success_status = "passed" : this.cmi.success_status = "failed")), s = !1, this.adl.nav.request !== ((z = (D = (P = this.startingData) === null || P === void 0 ? void 0 : P.adl) === null || D === void 0 ? void 0 : D.nav) === null || z === void 0 ? void 0 : z.request) && this.adl.nav.request !== "_none_" && (s = !0), R = this.getCommitObject(e), typeof this.settings.lmsCommitUrl != "string" ? [3, 2] : [4, this.processHttpRequest(this.settings.lmsCommitUrl, R, e)];
                case 1:
                  return y = U.sent(), s && y.navRequest !== void 0 && y.navRequest !== "" && Function('"use strict";(() => { '.concat(y.navRequest, " })()"))(), [2, y];
                case 2:
                  return [2, {
                    result: M.global_constants.SCORM_TRUE,
                    errorCode: 0
                  }];
              }
            });
          });
        }, r;
      }(x.default);
    }
  ),
  /***/
  589: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIArray: function() {
          return (
            /* binding */
            o
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(319), M = c(784), i = c(797), o = function(C) {
        (0, p.__extends)(w, C);
        function w(g) {
          var A = C.call(this) || this;
          return A.__children = g.children, A._errorCode = g.errorCode || i.scorm12_errors.GENERAL, A._errorClass = g.errorClass || M.BaseScormValidationError, A.childArray = [], A;
        }
        return w.prototype.reset = function(g) {
          if (g === void 0 && (g = !1), this._initialized = !1, g)
            this.childArray = [];
          else
            for (var A = 0; A < this.childArray.length; A++)
              this.childArray[A].reset();
        }, Object.defineProperty(w.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(g) {
            throw new this._errorClass(this._errorCode);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(w.prototype, "_count", {
          get: function() {
            return this.childArray.length;
          },
          set: function(g) {
            throw new this._errorClass(this._errorCode);
          },
          enumerable: !1,
          configurable: !0
        }), w.prototype.toJSON = function() {
          this.jsonString = !0;
          for (var g = {}, A = 0; A < this.childArray.length; A++)
            g[A + ""] = this.childArray[A];
          return delete this.jsonString, g;
        }, w;
      }(x.BaseCMI);
    }
  ),
  /***/
  319: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        BaseCMI: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        BaseRootCMI: function() {
          return (
            /* binding */
            M
          );
        }
        /* harmony export */
      });
      var p = c(635), x = function() {
        function i() {
          this.jsonString = !1, this._initialized = !1;
        }
        return Object.defineProperty(i.prototype, "initialized", {
          get: function() {
            return this._initialized;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(i.prototype, "start_time", {
          get: function() {
            return this._start_time;
          },
          enumerable: !1,
          configurable: !0
        }), i.prototype.initialize = function() {
          this._initialized = !0;
        }, i.prototype.setStartTime = function() {
          this._start_time = (/* @__PURE__ */ new Date()).getTime();
        }, i;
      }(), M = function(i) {
        (0, p.__extends)(o, i);
        function o() {
          return i !== null && i.apply(this, arguments) || this;
        }
        return o;
      }(x);
    }
  ),
  /***/
  434: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIScore: function() {
          return (
            /* binding */
            w
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(340), M = c(417), i = c(319), o = c(449), C = c(797), w = function(g) {
        (0, p.__extends)(A, g);
        function A(L) {
          var b = g.call(this) || this;
          return b._raw = "", b._min = "", b.__children = L.score_children || x.scorm12_constants.score_children, b.__score_range = L.score_range ? M.scorm12_regex.score_range : !1, b._max = L.max || L.max === "" ? L.max : "100", b.__invalid_error_code = L.invalidErrorCode || C.scorm12_errors.INVALID_SET_VALUE, b.__invalid_type_code = L.invalidTypeCode || C.scorm12_errors.TYPE_MISMATCH, b.__invalid_range_code = L.invalidRangeCode || C.scorm12_errors.VALUE_OUT_OF_RANGE, b.__decimal_regex = L.decimalRegex || M.scorm12_regex.CMIDecimal, b.__error_class = L.errorClass, b;
        }
        return A.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(A.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(L) {
            throw new this.__error_class(this.__invalid_error_code);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(A.prototype, "raw", {
          get: function() {
            return this._raw;
          },
          set: function(L) {
            (0, o.checkValidFormat)(L, this.__decimal_regex, this.__invalid_type_code, this.__error_class) && (!this.__score_range || (0, o.checkValidRange)(L, this.__score_range, this.__invalid_range_code, this.__error_class)) && (this._raw = L);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(A.prototype, "min", {
          get: function() {
            return this._min;
          },
          set: function(L) {
            (0, o.checkValidFormat)(L, this.__decimal_regex, this.__invalid_type_code, this.__error_class) && (!this.__score_range || (0, o.checkValidRange)(L, this.__score_range, this.__invalid_range_code, this.__error_class)) && (this._min = L);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(A.prototype, "max", {
          get: function() {
            return this._max;
          },
          set: function(L) {
            (0, o.checkValidFormat)(L, this.__decimal_regex, this.__invalid_type_code, this.__error_class) && (!this.__score_range || (0, o.checkValidRange)(L, this.__score_range, this.__invalid_range_code, this.__error_class)) && (this._max = L);
          },
          enumerable: !1,
          configurable: !0
        }), A.prototype.toJSON = function() {
          this.jsonString = !0;
          var L = {
            raw: this.raw,
            min: this.min,
            max: this.max
          };
          return delete this.jsonString, L;
        }, A;
      }(i.BaseCMI);
    }
  ),
  /***/
  449: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        checkValidFormat: function() {
          return (
            /* binding */
            p
          );
        },
        /* harmony export */
        checkValidRange: function() {
          return (
            /* binding */
            x
          );
        }
        /* harmony export */
      });
      function p(M, i, o, C, w) {
        if (typeof M != "string")
          return !1;
        var g = new RegExp(i), A = M.match(g);
        if (w && M === "")
          return !0;
        if (M === void 0 || !A || A[0] === "")
          throw new C(o);
        return !0;
      }
      function x(M, i, o, C) {
        var w = i.split("#");
        if (M = M * 1, w[0] && M >= w[0]) {
          if (w[1] && (w[1] === "*" || M <= w[1]))
            return !0;
          throw new C(o);
        } else
          throw new C(o);
      }
    }
  ),
  /***/
  989: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        CMI: function() {
          return (
            /* binding */
            n
          );
        }
      });
      var p = c(635), x = c(340), M = c(797), i = c(417), o = c(179), C = c(319), w = c(915), g = c(434), A = c(864), L = function(m) {
        (0, p.__extends)(f, m);
        function f() {
          var _ = m.call(this) || this;
          return _.__children = x.scorm12_constants.core_children, _._student_id = "", _._student_name = "", _._lesson_location = "", _._credit = "", _._lesson_status = "not attempted", _._entry = "", _._total_time = "", _._lesson_mode = "normal", _._exit = "", _._session_time = "00:00:00", _._suspend_data = "", _.score = new g.CMIScore({
            score_children: x.scorm12_constants.score_children,
            score_range: i.scorm12_regex.score_range,
            invalidErrorCode: M.scorm12_errors.INVALID_SET_VALUE,
            invalidTypeCode: M.scorm12_errors.TYPE_MISMATCH,
            invalidRangeCode: M.scorm12_errors.VALUE_OUT_OF_RANGE,
            errorClass: o.Scorm12ValidationError
          }), _;
        }
        return f.prototype.initialize = function() {
          var _;
          m.prototype.initialize.call(this), (_ = this.score) === null || _ === void 0 || _.initialize();
        }, f.prototype.reset = function() {
          var _;
          this._initialized = !1, this._exit = "", this._entry = "", this._session_time = "00:00:00", (_ = this.score) === null || _ === void 0 || _.reset();
        }, Object.defineProperty(f.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(_) {
            throw new o.Scorm12ValidationError(M.scorm12_errors.INVALID_SET_VALUE);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "student_id", {
          get: function() {
            return this._student_id;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._student_id = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "student_name", {
          get: function() {
            return this._student_name;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._student_name = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "lesson_location", {
          get: function() {
            return this._lesson_location;
          },
          set: function(_) {
            (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIString256, !0) && (this._lesson_location = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "credit", {
          get: function() {
            return this._credit;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._credit = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "lesson_status", {
          get: function() {
            return this._lesson_status;
          },
          set: function(_) {
            this.initialized ? (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIStatus) && (this._lesson_status = _) : (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIStatus2) && (this._lesson_status = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "entry", {
          get: function() {
            return this._entry;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._entry = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "total_time", {
          get: function() {
            return this._total_time;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._total_time = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "lesson_mode", {
          get: function() {
            return this._lesson_mode;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._lesson_mode = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "exit", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(M.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._exit;
          },
          set: function(_) {
            (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIExit, !0) && (this._exit = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "session_time", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(M.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._session_time;
          },
          set: function(_) {
            (0, w.check12ValidFormat)(_, i.scorm12_regex.CMITimespan) && (this._session_time = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "suspend_data", {
          get: function() {
            return this._suspend_data;
          },
          set: function(_) {
            (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIString4096, !0) && (this._suspend_data = _);
          },
          enumerable: !1,
          configurable: !0
        }), f.prototype.getCurrentTotalTime = function(_) {
          var I = this._session_time, T = _;
          if (typeof T < "u" && T !== null) {
            var O = (/* @__PURE__ */ new Date()).getTime() - T;
            I = A.getSecondsAsHHMMSS(O / 1e3);
          }
          return A.addHHMMSSTimeStrings(this._total_time, I, new RegExp(i.scorm12_regex.CMITimespan));
        }, f.prototype.toJSON = function() {
          this.jsonString = !0;
          var _ = {
            student_id: this.student_id,
            student_name: this.student_name,
            lesson_location: this.lesson_location,
            credit: this.credit,
            lesson_status: this.lesson_status,
            entry: this.entry,
            lesson_mode: this.lesson_mode,
            exit: this.exit,
            session_time: this.session_time,
            score: this.score
          };
          return delete this.jsonString, _;
        }, f;
      }(C.BaseCMI), b = c(176), a = c(532), u = c(181), l = c(833), n = function(m) {
        (0, p.__extends)(f, m);
        function f(_, I, T) {
          var O = m.call(this) || this;
          return O.__children = "", O.__version = "3.4", O._launch_data = "", O._comments = "", O._comments_from_lms = "", T && O.initialize(), O.__children = _ || x.scorm12_constants.cmi_children, O.core = new L(), O.objectives = new b.CMIObjectives(), O.student_data = I || new a.CMIStudentData(), O.student_preference = new u.CMIStudentPreference(), O.interactions = new l.CMIInteractions(), O;
        }
        return f.prototype.reset = function() {
          var _, I, T;
          this._initialized = !1, this._launch_data = "", this._comments = "", (_ = this.core) === null || _ === void 0 || _.reset(), this.objectives = new b.CMIObjectives(), this.interactions = new l.CMIInteractions(), (I = this.student_data) === null || I === void 0 || I.reset(), (T = this.student_preference) === null || T === void 0 || T.reset();
        }, f.prototype.initialize = function() {
          var _, I, T, O, j;
          m.prototype.initialize.call(this), (_ = this.core) === null || _ === void 0 || _.initialize(), (I = this.objectives) === null || I === void 0 || I.initialize(), (T = this.student_data) === null || T === void 0 || T.initialize(), (O = this.student_preference) === null || O === void 0 || O.initialize(), (j = this.interactions) === null || j === void 0 || j.initialize();
        }, f.prototype.toJSON = function() {
          this.jsonString = !0;
          var _ = {
            suspend_data: this.suspend_data,
            launch_data: this.launch_data,
            comments: this.comments,
            comments_from_lms: this.comments_from_lms,
            core: this.core,
            objectives: this.objectives,
            student_data: this.student_data,
            student_preference: this.student_preference,
            interactions: this.interactions
          };
          return delete this.jsonString, _;
        }, Object.defineProperty(f.prototype, "_version", {
          get: function() {
            return this.__version;
          },
          set: function(_) {
            throw new o.Scorm12ValidationError(M.scorm12_errors.INVALID_SET_VALUE);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(_) {
            throw new o.Scorm12ValidationError(M.scorm12_errors.INVALID_SET_VALUE);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "suspend_data", {
          get: function() {
            var _;
            return (_ = this.core) === null || _ === void 0 ? void 0 : _.suspend_data;
          },
          set: function(_) {
            this.core && (this.core.suspend_data = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "launch_data", {
          get: function() {
            return this._launch_data;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._launch_data = _;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "comments", {
          get: function() {
            return this._comments;
          },
          set: function(_) {
            (0, w.check12ValidFormat)(_, i.scorm12_regex.CMIString4096, !0) && (this._comments = _);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(f.prototype, "comments_from_lms", {
          get: function() {
            return this._comments_from_lms;
          },
          set: function(_) {
            if (this.initialized)
              throw new o.Scorm12ValidationError(M.scorm12_errors.READ_ONLY_ELEMENT);
            this._comments_from_lms = _;
          },
          enumerable: !1,
          configurable: !0
        }), f.prototype.getCurrentTotalTime = function() {
          return this.core.getCurrentTotalTime(this.start_time);
        }, f;
      }(C.BaseRootCMI);
    }
  ),
  /***/
  833: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIInteractions: function() {
          return (
            /* binding */
            A
          );
        },
        /* harmony export */
        CMIInteractionsCorrectResponsesObject: function() {
          return (
            /* binding */
            a
          );
        },
        /* harmony export */
        CMIInteractionsObject: function() {
          return (
            /* binding */
            L
          );
        },
        /* harmony export */
        CMIInteractionsObjectivesObject: function() {
          return (
            /* binding */
            b
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(589), M = c(340), i = c(797), o = c(179), C = c(319), w = c(915), g = c(417), A = function(u) {
        (0, p.__extends)(l, u);
        function l() {
          return u.call(this, {
            children: M.scorm12_constants.interactions_children,
            errorCode: i.scorm12_errors.INVALID_SET_VALUE,
            errorClass: o.Scorm12ValidationError
          }) || this;
        }
        return l;
      }(x.CMIArray), L = function(u) {
        (0, p.__extends)(l, u);
        function l() {
          var n = u.call(this) || this;
          return n._id = "", n._time = "", n._type = "", n._weighting = "", n._student_response = "", n._result = "", n._latency = "", n.objectives = new x.CMIArray({
            errorCode: i.scorm12_errors.INVALID_SET_VALUE,
            errorClass: o.Scorm12ValidationError,
            children: M.scorm12_constants.objectives_children
          }), n.correct_responses = new x.CMIArray({
            errorCode: i.scorm12_errors.INVALID_SET_VALUE,
            errorClass: o.Scorm12ValidationError,
            children: M.scorm12_constants.correct_responses_children
          }), n;
        }
        return l.prototype.initialize = function() {
          var n, m;
          u.prototype.initialize.call(this), (n = this.objectives) === null || n === void 0 || n.initialize(), (m = this.correct_responses) === null || m === void 0 || m.initialize();
        }, l.prototype.reset = function() {
          var n, m;
          this._initialized = !1, this._id = "", this._time = "", this._type = "", this._weighting = "", this._student_response = "", this._result = "", this._latency = "", (n = this.objectives) === null || n === void 0 || n.reset(), (m = this.correct_responses) === null || m === void 0 || m.reset();
        }, Object.defineProperty(l.prototype, "id", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._id;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIIdentifier) && (this._id = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "time", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._time;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMITime) && (this._time = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "type", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._type;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIType) && (this._type = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "weighting", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._weighting;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIDecimal) && (0, w.check12ValidRange)(n, g.scorm12_regex.weighting_range) && (this._weighting = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "student_response", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._student_response;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIFeedback, !0) && (this._student_response = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "result", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._result;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIResult) && (this._result = n);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(l.prototype, "latency", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._latency;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMITimespan) && (this._latency = n);
          },
          enumerable: !1,
          configurable: !0
        }), l.prototype.toJSON = function() {
          this.jsonString = !0;
          var n = {
            id: this.id,
            time: this.time,
            type: this.type,
            weighting: this.weighting,
            student_response: this.student_response,
            result: this.result,
            latency: this.latency,
            objectives: this.objectives,
            correct_responses: this.correct_responses
          };
          return delete this.jsonString, n;
        }, l;
      }(C.BaseCMI), b = function(u) {
        (0, p.__extends)(l, u);
        function l() {
          var n = u.call(this) || this;
          return n._id = "", n;
        }
        return l.prototype.reset = function() {
          this._initialized = !1, this._id = "";
        }, Object.defineProperty(l.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIIdentifier) && (this._id = n);
          },
          enumerable: !1,
          configurable: !0
        }), l.prototype.toJSON = function() {
          this.jsonString = !0;
          var n = {
            id: this.id
          };
          return delete this.jsonString, n;
        }, l;
      }(C.BaseCMI), a = function(u) {
        (0, p.__extends)(l, u);
        function l() {
          var n = u.call(this) || this;
          return n._pattern = "", n;
        }
        return l.prototype.reset = function() {
          this._initialized = !1, this._pattern = "";
        }, Object.defineProperty(l.prototype, "pattern", {
          get: function() {
            if (!this.jsonString)
              throw new o.Scorm12ValidationError(i.scorm12_errors.WRITE_ONLY_ELEMENT);
            return this._pattern;
          },
          set: function(n) {
            (0, w.check12ValidFormat)(n, g.scorm12_regex.CMIFeedback, !0) && (this._pattern = n);
          },
          enumerable: !1,
          configurable: !0
        }), l.prototype.toJSON = function() {
          this.jsonString = !0;
          var n = {
            pattern: this._pattern
          };
          return delete this.jsonString, n;
        }, l;
      }(C.BaseCMI);
    }
  ),
  /***/
  331: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        NAV: function() {
          return (
            /* binding */
            o
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(319), M = c(915), i = c(417), o = function(C) {
        (0, p.__extends)(w, C);
        function w() {
          var g = C.call(this) || this;
          return g._event = "", g;
        }
        return w.prototype.reset = function() {
          this._event = "", this._initialized = !1;
        }, Object.defineProperty(w.prototype, "event", {
          get: function() {
            return this._event;
          },
          set: function(g) {
            (0, M.check12ValidFormat)(g, i.scorm12_regex.NAVEvent) && (this._event = g);
          },
          enumerable: !1,
          configurable: !0
        }), w.prototype.toJSON = function() {
          this.jsonString = !0;
          var g = {
            event: this.event
          };
          return delete this.jsonString, g;
        }, w;
      }(x.BaseCMI);
    }
  ),
  /***/
  176: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIObjectives: function() {
          return (
            /* binding */
            L
          );
        },
        /* harmony export */
        CMIObjectivesObject: function() {
          return (
            /* binding */
            b
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(319), M = c(434), i = c(340), o = c(417), C = c(797), w = c(179), g = c(915), A = c(589), L = function(a) {
        (0, p.__extends)(u, a);
        function u() {
          return a.call(this, {
            children: i.scorm12_constants.objectives_children,
            errorCode: C.scorm12_errors.INVALID_SET_VALUE,
            errorClass: w.Scorm12ValidationError
          }) || this;
        }
        return u;
      }(A.CMIArray), b = function(a) {
        (0, p.__extends)(u, a);
        function u() {
          var l = a.call(this) || this;
          return l._id = "", l._status = "", l.score = new M.CMIScore({
            score_children: i.scorm12_constants.score_children,
            score_range: o.scorm12_regex.score_range,
            invalidErrorCode: C.scorm12_errors.INVALID_SET_VALUE,
            invalidTypeCode: C.scorm12_errors.TYPE_MISMATCH,
            invalidRangeCode: C.scorm12_errors.VALUE_OUT_OF_RANGE,
            errorClass: w.Scorm12ValidationError
          }), l;
        }
        return u.prototype.reset = function() {
          var l;
          this._initialized = !1, this._id = "", this._status = "", (l = this.score) === null || l === void 0 || l.reset();
        }, Object.defineProperty(u.prototype, "id", {
          get: function() {
            return this._id;
          },
          set: function(l) {
            (0, g.check12ValidFormat)(l, o.scorm12_regex.CMIIdentifier) && (this._id = l);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(u.prototype, "status", {
          get: function() {
            return this._status;
          },
          set: function(l) {
            (0, g.check12ValidFormat)(l, o.scorm12_regex.CMIStatus2) && (this._status = l);
          },
          enumerable: !1,
          configurable: !0
        }), u.prototype.toJSON = function() {
          this.jsonString = !0;
          var l = {
            id: this.id,
            status: this.status,
            score: this.score
          };
          return delete this.jsonString, l;
        }, u;
      }(x.BaseCMI);
    }
  ),
  /***/
  532: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIStudentData: function() {
          return (
            /* binding */
            C
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(319), M = c(340), i = c(179), o = c(797), C = function(w) {
        (0, p.__extends)(g, w);
        function g(A) {
          var L = w.call(this) || this;
          return L._mastery_score = "", L._max_time_allowed = "", L._time_limit_action = "", L.__children = A || M.scorm12_constants.student_data_children, L;
        }
        return g.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(g.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(A) {
            throw new i.Scorm12ValidationError(o.scorm12_errors.INVALID_SET_VALUE);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(g.prototype, "mastery_score", {
          get: function() {
            return this._mastery_score;
          },
          set: function(A) {
            if (this.initialized)
              throw new i.Scorm12ValidationError(o.scorm12_errors.READ_ONLY_ELEMENT);
            this._mastery_score = A;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(g.prototype, "max_time_allowed", {
          get: function() {
            return this._max_time_allowed;
          },
          set: function(A) {
            if (this.initialized)
              throw new i.Scorm12ValidationError(o.scorm12_errors.READ_ONLY_ELEMENT);
            this._max_time_allowed = A;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(g.prototype, "time_limit_action", {
          get: function() {
            return this._time_limit_action;
          },
          set: function(A) {
            if (this.initialized)
              throw new i.Scorm12ValidationError(o.scorm12_errors.READ_ONLY_ELEMENT);
            this._time_limit_action = A;
          },
          enumerable: !1,
          configurable: !0
        }), g.prototype.toJSON = function() {
          this.jsonString = !0;
          var A = {
            mastery_score: this.mastery_score,
            max_time_allowed: this.max_time_allowed,
            time_limit_action: this.time_limit_action
          };
          return delete this.jsonString, A;
        }, g;
      }(x.BaseCMI);
    }
  ),
  /***/
  181: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CMIStudentPreference: function() {
          return (
            /* binding */
            g
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(319), M = c(340), i = c(179), o = c(915), C = c(417), w = c(797), g = function(A) {
        (0, p.__extends)(L, A);
        function L(b) {
          var a = A.call(this) || this;
          return a._audio = "", a._language = "", a._speed = "", a._text = "", a.__children = b || M.scorm12_constants.student_preference_children, a;
        }
        return L.prototype.reset = function() {
          this._initialized = !1;
        }, Object.defineProperty(L.prototype, "_children", {
          get: function() {
            return this.__children;
          },
          set: function(b) {
            throw new i.Scorm12ValidationError(w.scorm12_errors.INVALID_SET_VALUE);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(L.prototype, "audio", {
          get: function() {
            return this._audio;
          },
          set: function(b) {
            (0, o.check12ValidFormat)(b, C.scorm12_regex.CMISInteger) && (0, o.check12ValidRange)(b, C.scorm12_regex.audio_range) && (this._audio = b);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(L.prototype, "language", {
          get: function() {
            return this._language;
          },
          set: function(b) {
            (0, o.check12ValidFormat)(b, C.scorm12_regex.CMIString256) && (this._language = b);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(L.prototype, "speed", {
          get: function() {
            return this._speed;
          },
          set: function(b) {
            (0, o.check12ValidFormat)(b, C.scorm12_regex.CMISInteger) && (0, o.check12ValidRange)(b, C.scorm12_regex.speed_range) && (this._speed = b);
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(L.prototype, "text", {
          get: function() {
            return this._text;
          },
          set: function(b) {
            (0, o.check12ValidFormat)(b, C.scorm12_regex.CMISInteger) && (0, o.check12ValidRange)(b, C.scorm12_regex.text_range) && (this._text = b);
          },
          enumerable: !1,
          configurable: !0
        }), L.prototype.toJSON = function() {
          this.jsonString = !0;
          var b = {
            audio: this.audio,
            language: this.language,
            speed: this.speed,
            text: this.text
          };
          return delete this.jsonString, b;
        }, L;
      }(x.BaseCMI);
    }
  ),
  /***/
  915: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        check12ValidFormat: function() {
          return (
            /* binding */
            i
          );
        },
        /* harmony export */
        check12ValidRange: function() {
          return (
            /* binding */
            o
          );
        }
        /* harmony export */
      });
      var p = c(449), x = c(797), M = c(179);
      function i(C, w, g) {
        return (0, p.checkValidFormat)(C, w, x.scorm12_errors.TYPE_MISMATCH, M.Scorm12ValidationError, g);
      }
      function o(C, w, g) {
        if (!g && C === "")
          throw new M.Scorm12ValidationError(x.scorm12_errors.VALUE_OUT_OF_RANGE);
        return (0, p.checkValidRange)(C, w, x.scorm12_errors.VALUE_OUT_OF_RANGE, M.Scorm12ValidationError);
      }
    }
  ),
  /***/
  340: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        aicc_constants: function() {
          return (
            /* binding */
            i
          );
        },
        /* harmony export */
        global_constants: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        scorm12_constants: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        scorm2004_constants: function() {
          return (
            /* binding */
            o
          );
        }
        /* harmony export */
      });
      var p = c(635), x = {
        SCORM_TRUE: "true",
        SCORM_FALSE: "false",
        STATE_NOT_INITIALIZED: 0,
        STATE_INITIALIZED: 1,
        STATE_TERMINATED: 2
      }, M = {
        cmi_children: "core,suspend_data,launch_data,comments,objectives,student_data,student_preference,interactions",
        core_children: "student_id,student_name,lesson_location,credit,lesson_status,entry,score,total_time,lesson_mode,exit,session_time",
        score_children: "raw,min,max",
        comments_children: "content,location,time",
        objectives_children: "id,score,status",
        correct_responses_children: "pattern",
        student_data_children: "mastery_score,max_time_allowed,time_limit_action",
        student_preference_children: "audio,language,speed,text",
        interactions_children: "id,objectives,time,type,correct_responses,weighting,student_response,result,latency",
        error_descriptions: {
          101: {
            basicMessage: "General Exception",
            detailMessage: "No specific error code exists to describe the error. Use LMSGetDiagnostic for more information"
          },
          201: {
            basicMessage: "Invalid argument error",
            detailMessage: "Indicates that an argument represents an invalid data model element or is otherwise incorrect."
          },
          202: {
            basicMessage: "Element cannot have children",
            detailMessage: 'Indicates that LMSGetValue was called with a data model element name that ends in "_children" for a data model element that does not support the "_children" suffix.'
          },
          203: {
            basicMessage: "Element not an array - cannot have count",
            detailMessage: 'Indicates that LMSGetValue was called with a data model element name that ends in "_count" for a data model element that does not support the "_count" suffix.'
          },
          301: {
            basicMessage: "Not initialized",
            detailMessage: "Indicates that an API call was made before the call to lmsInitialize."
          },
          401: {
            basicMessage: "Not implemented error",
            detailMessage: "The data model element indicated in a call to LMSGetValue or LMSSetValue is valid, but was not implemented by this LMS. SCORM 1.2 defines a set of data model elements as being optional for an LMS to implement."
          },
          402: {
            basicMessage: "Invalid set value, element is a keyword",
            detailMessage: 'Indicates that LMSSetValue was called on a data model element that represents a keyword (elements that end in "_children" and "_count").'
          },
          403: {
            basicMessage: "Element is read only",
            detailMessage: "LMSSetValue was called with a data model element that can only be read."
          },
          404: {
            basicMessage: "Element is write only",
            detailMessage: "LMSGetValue was called on a data model element that can only be written to."
          },
          405: {
            basicMessage: "Incorrect Data Type",
            detailMessage: "LMSSetValue was called with a value that is not consistent with the data format of the supplied data model element."
          },
          407: {
            basicMessage: "Element Value Out Of Range",
            detailMessage: "The numeric value supplied to a LMSSetValue call is outside of the numeric range allowed for the supplied data model element."
          },
          408: {
            basicMessage: "Data Model Dependency Not Established",
            detailMessage: "Some data model elements cannot be set until another data model element was set. This error condition indicates that the prerequisite element was not set before the dependent element."
          }
        }
      }, i = (0, p.__assign)((0, p.__assign)({}, M), {
        cmi_children: "core,suspend_data,launch_data,comments,objectives,student_data,student_preference,interactions,evaluation",
        student_preference_children: "audio,language,lesson_type,speed,text,text_color,text_location,text_size,video,windows",
        student_data_children: "attempt_number,tries,mastery_score,max_time_allowed,time_limit_action",
        student_demographics_children: "city,class,company,country,experience,familiar_name,instructor_name,title,native_language,state,street_address,telephone,years_experience",
        tries_children: "time,status,score",
        attempt_records_children: "score,lesson_status",
        paths_children: "location_id,date,time,status,why_left,time_in_element"
      }), o = {
        cmi_children: "_version,comments_from_learner,comments_from_lms,completion_status,credit,entry,exit,interactions,launch_data,learner_id,learner_name,learner_preference,location,max_time_allowed,mode,objectives,progress_measure,scaled_passing_score,score,session_time,success_status,suspend_data,time_limit_action,total_time",
        comments_children: "comment,timestamp,location",
        score_children: "max,raw,scaled,min",
        objectives_children: "progress_measure,completion_status,success_status,description,score,id",
        correct_responses_children: "pattern",
        student_data_children: "mastery_score,max_time_allowed,time_limit_action",
        student_preference_children: "audio_level,audio_captioning,delivery_speed,language",
        interactions_children: "id,type,objectives,timestamp,correct_responses,weighting,learner_response,result,latency,description",
        adl_data_children: "id,store",
        error_descriptions: {
          0: {
            basicMessage: "No Error",
            detailMessage: "No error occurred, the previous API call was successful."
          },
          101: {
            basicMessage: "General Exception",
            detailMessage: "No specific error code exists to describe the error. Use GetDiagnostic for more information."
          },
          102: {
            basicMessage: "General Initialization Failure",
            detailMessage: "Call to Initialize failed for an unknown reason."
          },
          103: {
            basicMessage: "Already Initialized",
            detailMessage: "Call to Initialize failed because Initialize was already called."
          },
          104: {
            basicMessage: "Content Instance Terminated",
            detailMessage: "Call to Initialize failed because Terminate was already called."
          },
          111: {
            basicMessage: "General Termination Failure",
            detailMessage: "Call to Terminate failed for an unknown reason."
          },
          112: {
            basicMessage: "Termination Before Initialization",
            detailMessage: "Call to Terminate failed because it was made before the call to Initialize."
          },
          113: {
            basicMessage: "Termination After Termination",
            detailMessage: "Call to Terminate failed because Terminate was already called."
          },
          122: {
            basicMessage: "Retrieve Data Before Initialization",
            detailMessage: "Call to GetValue failed because it was made before the call to Initialize."
          },
          123: {
            basicMessage: "Retrieve Data After Termination",
            detailMessage: "Call to GetValue failed because it was made after the call to Terminate."
          },
          132: {
            basicMessage: "Store Data Before Initialization",
            detailMessage: "Call to SetValue failed because it was made before the call to Initialize."
          },
          133: {
            basicMessage: "Store Data After Termination",
            detailMessage: "Call to SetValue failed because it was made after the call to Terminate."
          },
          142: {
            basicMessage: "Commit Before Initialization",
            detailMessage: "Call to Commit failed because it was made before the call to Initialize."
          },
          143: {
            basicMessage: "Commit After Termination",
            detailMessage: "Call to Commit failed because it was made after the call to Terminate."
          },
          201: {
            basicMessage: "General Argument Error",
            detailMessage: "An invalid argument was passed to an API method (usually indicates that Initialize, Commit or Terminate did not receive the expected empty string argument."
          },
          301: {
            basicMessage: "General Get Failure",
            detailMessage: "Indicates a failed GetValue call where no other specific error code is applicable. Use GetDiagnostic for more information."
          },
          351: {
            basicMessage: "General Set Failure",
            detailMessage: "Indicates a failed SetValue call where no other specific error code is applicable. Use GetDiagnostic for more information."
          },
          391: {
            basicMessage: "General Commit Failure",
            detailMessage: "Indicates a failed Commit call where no other specific error code is applicable. Use GetDiagnostic for more information."
          },
          401: {
            basicMessage: "Undefined Data Model Element",
            detailMessage: "The data model element name passed to GetValue or SetValue is not a valid SCORM data model element."
          },
          402: {
            basicMessage: "Unimplemented Data Model Element",
            detailMessage: "The data model element indicated in a call to GetValue or SetValue is valid, but was not implemented by this LMS. In SCORM 2004, this error would indicate an LMS that is not fully SCORM conformant."
          },
          403: {
            basicMessage: "Data Model Element Value Not Initialized",
            detailMessage: "Attempt to read a data model element that has not been initialized by the LMS or through a SetValue call. This error condition is often reached during normal execution of a SCO."
          },
          404: {
            basicMessage: "Data Model Element Is Read Only",
            detailMessage: "SetValue was called with a data model element that can only be read."
          },
          405: {
            basicMessage: "Data Model Element Is Write Only",
            detailMessage: "GetValue was called on a data model element that can only be written to."
          },
          406: {
            basicMessage: "Data Model Element Type Mismatch",
            detailMessage: "SetValue was called with a value that is not consistent with the data format of the supplied data model element."
          },
          407: {
            basicMessage: "Data Model Element Value Out Of Range",
            detailMessage: "The numeric value supplied to a SetValue call is outside of the numeric range allowed for the supplied data model element."
          },
          408: {
            basicMessage: "Data Model Dependency Not Established",
            detailMessage: "Some data model elements cannot be set until another data model element was set. This error condition indicates that the prerequisite element was not set before the dependent element."
          }
        }
      };
    }
  ),
  /***/
  56: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        CompletionStatus: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        LogLevelEnum: function() {
          return (
            /* binding */
            i
          );
        },
        /* harmony export */
        NAVBoolean: function() {
          return (
            /* binding */
            p
          );
        },
        /* harmony export */
        SuccessStatus: function() {
          return (
            /* binding */
            x
          );
        }
        /* harmony export */
      });
      var p;
      (function(o) {
        o.unknown = "unknown", o.true = "true", o.false = "false";
      })(p || (p = {}));
      var x;
      (function(o) {
        o.passed = "passed", o.failed = "failed", o.unknown = "unknown";
      })(x || (x = {}));
      var M;
      (function(o) {
        o.completed = "completed", o.incomplete = "incomplete", o.unknown = "unknown";
      })(M || (M = {}));
      var i;
      (function(o) {
        o[o._ = 0] = "_", o[o.DEBUG = 1] = "DEBUG", o[o.INFO = 2] = "INFO", o[o.WARN = 3] = "WARN", o[o.ERROR = 4] = "ERROR", o[o.NONE = 5] = "NONE";
      })(i || (i = {}));
    }
  ),
  /***/
  797: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        global_errors: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        scorm12_errors: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        scorm2004_errors: function() {
          return (
            /* binding */
            i
          );
        }
        /* harmony export */
      });
      var p = c(635), x = {
        GENERAL: 101,
        INITIALIZATION_FAILED: 101,
        INITIALIZED: 101,
        TERMINATED: 101,
        TERMINATION_FAILURE: 101,
        TERMINATION_BEFORE_INIT: 101,
        MULTIPLE_TERMINATION: 101,
        RETRIEVE_BEFORE_INIT: 101,
        RETRIEVE_AFTER_TERM: 101,
        STORE_BEFORE_INIT: 101,
        STORE_AFTER_TERM: 101,
        COMMIT_BEFORE_INIT: 101,
        COMMIT_AFTER_TERM: 101,
        ARGUMENT_ERROR: 101,
        CHILDREN_ERROR: 101,
        COUNT_ERROR: 101,
        GENERAL_GET_FAILURE: 101,
        GENERAL_SET_FAILURE: 101,
        GENERAL_COMMIT_FAILURE: 101,
        UNDEFINED_DATA_MODEL: 101,
        UNIMPLEMENTED_ELEMENT: 101,
        VALUE_NOT_INITIALIZED: 101,
        INVALID_SET_VALUE: 101,
        READ_ONLY_ELEMENT: 101,
        WRITE_ONLY_ELEMENT: 101,
        TYPE_MISMATCH: 101,
        VALUE_OUT_OF_RANGE: 101,
        DEPENDENCY_NOT_ESTABLISHED: 101
      }, M = (0, p.__assign)((0, p.__assign)({}, x), { RETRIEVE_BEFORE_INIT: 301, STORE_BEFORE_INIT: 301, COMMIT_BEFORE_INIT: 301, ARGUMENT_ERROR: 201, CHILDREN_ERROR: 202, COUNT_ERROR: 203, UNDEFINED_DATA_MODEL: 401, UNIMPLEMENTED_ELEMENT: 401, VALUE_NOT_INITIALIZED: 301, INVALID_SET_VALUE: 402, READ_ONLY_ELEMENT: 403, WRITE_ONLY_ELEMENT: 404, TYPE_MISMATCH: 405, VALUE_OUT_OF_RANGE: 407, DEPENDENCY_NOT_ESTABLISHED: 408 }), i = (0, p.__assign)((0, p.__assign)({}, x), { INITIALIZATION_FAILED: 102, INITIALIZED: 103, TERMINATED: 104, TERMINATION_FAILURE: 111, TERMINATION_BEFORE_INIT: 112, MULTIPLE_TERMINATIONS: 113, RETRIEVE_BEFORE_INIT: 122, RETRIEVE_AFTER_TERM: 123, STORE_BEFORE_INIT: 132, STORE_AFTER_TERM: 133, COMMIT_BEFORE_INIT: 142, COMMIT_AFTER_TERM: 143, ARGUMENT_ERROR: 201, GENERAL_GET_FAILURE: 301, GENERAL_SET_FAILURE: 351, GENERAL_COMMIT_FAILURE: 391, UNDEFINED_DATA_MODEL: 401, UNIMPLEMENTED_ELEMENT: 402, VALUE_NOT_INITIALIZED: 403, READ_ONLY_ELEMENT: 404, WRITE_ONLY_ELEMENT: 405, TYPE_MISMATCH: 406, VALUE_OUT_OF_RANGE: 407, DEPENDENCY_NOT_ESTABLISHED: 408 });
    }
  ),
  /***/
  417: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        aicc_regex: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        scorm12_regex: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        scorm2004_regex: function() {
          return (
            /* binding */
            i
          );
        }
        /* harmony export */
      });
      var p = c(635), x = {
        CMIString256: "^.{0,255}$",
        CMIString4096: "^.{0,4096}$",
        CMITime: "^(?:[01]\\d|2[0123]):(?:[012345]\\d):(?:[012345]\\d)$",
        CMITimespan: "^([0-9]{2,}):([0-9]{2}):([0-9]{2})(.[0-9]{1,2})?$",
        CMIInteger: "^\\d+$",
        CMISInteger: "^-?([0-9]+)$",
        CMIDecimal: "^-?([0-9]{0,3})(.[0-9]*)?$",
        CMIIdentifier: "^[\\u0021-\\u007E\\s]{0,255}$",
        CMIFeedback: "^.*$",
        CMIIndex: "[._](\\d+).",
        CMIStatus: "^(passed|completed|failed|incomplete|browsed)$",
        CMIStatus2: "^(passed|completed|failed|incomplete|browsed|not attempted)$",
        CMIExit: "^(time-out|suspend|logout|)$",
        CMIType: "^(true-false|choice|fill-in|matching|performance|sequencing|likert|numeric)$",
        CMIResult: "^(correct|wrong|unanticipated|neutral|([0-9]{0,3})?(\\.[0-9]*)?)$",
        NAVEvent: "^(previous|continue)$",
        score_range: "0#100",
        audio_range: "-1#100",
        speed_range: "-100#100",
        weighting_range: "-100#100",
        text_range: "-1#1"
      }, M = (0, p.__assign)((0, p.__assign)({}, x), {
        CMIIdentifier: "^\\w{1,255}$"
      }), i = {
        CMIString200: "^[\\u0000-\\uFFFF]{0,200}$",
        CMIString250: "^[\\u0000-\\uFFFF]{0,250}$",
        CMIString1000: "^[\\u0000-\\uFFFF]{0,1000}$",
        CMIString4000: "^[\\u0000-\\uFFFF]{0,4000}$",
        CMIString64000: "^[\\u0000-\\uFFFF]{0,64000}$",
        CMILang: "^([a-zA-Z]{2,3}|i|x)(-[a-zA-Z0-9-]{2,8})?$|^$",
        CMILangString250: "^({lang=([a-zA-Z]{2,3}|i|x)(-[a-zA-Z0-9-]{2,8})?})?((?!{.*$).{0,250}$)?$",
        CMILangcr: "^(({lang=([a-zA-Z]{2,3}|i|x)?(-[a-zA-Z0-9-]{2,8})?}))(.*?)$",
        CMILangString250cr: "^(({lang=([a-zA-Z]{2,3}|i|x)?(-[a-zA-Z0-9-]{2,8})?})?(.{0,250})?)?$",
        CMILangString4000: "^({lang=([a-zA-Z]{2,3}|i|x)(-[a-zA-Z0-9-]{2,8})?})?((?!{.*$).{0,4000}$)?$",
        CMITime: "^(19[7-9]{1}[0-9]{1}|20[0-2]{1}[0-9]{1}|203[0-8]{1})((-(0[1-9]{1}|1[0-2]{1}))((-(0[1-9]{1}|[1-2]{1}[0-9]{1}|3[0-1]{1}))(T([0-1]{1}[0-9]{1}|2[0-3]{1})((:[0-5]{1}[0-9]{1})((:[0-5]{1}[0-9]{1})((\\.[0-9]{1,2})((Z|([+|-]([0-1]{1}[0-9]{1}|2[0-3]{1})))(:[0-5]{1}[0-9]{1})?)?)?)?)?)?)?)?$",
        CMITimespan: "^P(?:([.,\\d]+)Y)?(?:([.,\\d]+)M)?(?:([.,\\d]+)W)?(?:([.,\\d]+)D)?(?:T?(?:([.,\\d]+)H)?(?:([.,\\d]+)M)?(?:([.,\\d]+)S)?)?$",
        CMIInteger: "^\\d+$",
        CMISInteger: "^-?([0-9]+)$",
        CMIDecimal: "^-?([0-9]{1,5})(\\.[0-9]{1,18})?$",
        CMIIdentifier: "^\\S{1,250}[a-zA-Z0-9]$",
        CMIShortIdentifier: "^[\\w\\.\\-\\_]{1,250}$",
        CMILongIdentifier: "^(?:(?!urn:)\\S{1,4000}|urn:[A-Za-z0-9-]{1,31}:\\S{1,4000}|.{1,4000})$",
        CMIFeedback: "^.*$",
        CMIIndex: "[._](\\d+).",
        CMIIndexStore: ".N(\\d+).",
        CMICStatus: "^(completed|incomplete|not attempted|unknown)$",
        CMISStatus: "^(passed|failed|unknown)$",
        CMIExit: "^(time-out|suspend|logout|normal)$",
        CMIType: "^(true-false|choice|fill-in|long-fill-in|matching|performance|sequencing|likert|numeric|other)$",
        CMIResult: "^(correct|incorrect|unanticipated|neutral|-?([0-9]{1,4})(\\.[0-9]{1,18})?)$",
        NAVEvent: "^(previous|continue|exit|exitAll|abandon|abandonAll|suspendAll|_none_|(\\{target=(?<choice_target>\\S{0,}[a-zA-Z0-9-_]+)})?choice|(\\{target=(?<jump_target>\\S{0,}[a-zA-Z0-9-_]+)})?jump)$",
        NAVBoolean: "^(unknown|true|false$)",
        NAVTarget: "^{target=\\S{0,}[a-zA-Z0-9-_]+}$",
        scaled_range: "-1#1",
        audio_range: "0#*",
        speed_range: "0#*",
        text_range: "-1#1",
        progress_range: "0#1"
      };
    }
  ),
  /***/
  784: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        BaseScormValidationError: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        ValidationError: function() {
          return (
            /* binding */
            M
          );
        }
        /* harmony export */
      });
      var p = c(635), x = function(i) {
        (0, p.__extends)(o, i);
        function o(C) {
          var w = i.call(this, C.toString()) || this;
          return w._errorCode = C, w.name = "ScormValidationError", w;
        }
        return Object.defineProperty(o.prototype, "errorCode", {
          get: function() {
            return this._errorCode;
          },
          enumerable: !1,
          configurable: !0
        }), o;
      }(Error), M = function(i) {
        (0, p.__extends)(o, i);
        function o(C, w, g) {
          var A = i.call(this, C) || this;
          return A._detailedMessage = "", A.message = w, A._errorMessage = w, g && (A._detailedMessage = g), A;
        }
        return Object.defineProperty(o.prototype, "errorMessage", {
          get: function() {
            return this._errorMessage;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(o.prototype, "detailedMessage", {
          get: function() {
            return this._detailedMessage;
          },
          enumerable: !1,
          configurable: !0
        }), o;
      }(x);
    }
  ),
  /***/
  179: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        Scorm12ValidationError: function() {
          return (
            /* binding */
            o
          );
        }
        /* harmony export */
      });
      var p = c(635), x = c(784), M = c(340), i = M.scorm12_constants.error_descriptions, o = function(C) {
        (0, p.__extends)(w, C);
        function w(g) {
          var A = this, L, b, a, u, l;
          return {}.hasOwnProperty.call(i, String(g)) ? A = C.call(this, g, ((L = i[String(g)]) === null || L === void 0 ? void 0 : L.basicMessage) || "Unknown error", (b = i[String(g)]) === null || b === void 0 ? void 0 : b.detailMessage) || this : A = C.call(this, 101, (u = (a = i[101]) === null || a === void 0 ? void 0 : a.basicMessage) !== null && u !== void 0 ? u : "General error", (l = i[101]) === null || l === void 0 ? void 0 : l.detailMessage) || this, A;
        }
        return w;
      }(x.ValidationError);
    }
  ),
  /***/
  864: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        SECONDS_PER_DAY: function() {
          return (
            /* binding */
            i
          );
        },
        /* harmony export */
        SECONDS_PER_HOUR: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        SECONDS_PER_MINUTE: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        SECONDS_PER_SECOND: function() {
          return (
            /* binding */
            p
          );
        },
        /* harmony export */
        addHHMMSSTimeStrings: function() {
          return (
            /* binding */
            b
          );
        },
        /* harmony export */
        addTwoDurations: function() {
          return (
            /* binding */
            L
          );
        },
        /* harmony export */
        countDecimals: function() {
          return (
            /* binding */
            l
          );
        },
        /* harmony export */
        flatten: function() {
          return (
            /* binding */
            a
          );
        },
        /* harmony export */
        formatMessage: function() {
          return (
            /* binding */
            n
          );
        },
        /* harmony export */
        getDurationAsSeconds: function() {
          return (
            /* binding */
            A
          );
        },
        /* harmony export */
        getSecondsAsHHMMSS: function() {
          return (
            /* binding */
            C
          );
        },
        /* harmony export */
        getSecondsAsISODuration: function() {
          return (
            /* binding */
            w
          );
        },
        /* harmony export */
        getTimeAsSeconds: function() {
          return (
            /* binding */
            g
          );
        },
        /* harmony export */
        stringMatches: function() {
          return (
            /* binding */
            m
          );
        },
        /* harmony export */
        unflatten: function() {
          return (
            /* binding */
            u
          );
        }
        /* harmony export */
      });
      var p = 1, x = 60, M = 60 * x, i = 24 * M, o = {
        D: i,
        H: M,
        M: x,
        S: p
      };
      function C(f) {
        if (!f || f <= 0)
          return "00:00:00";
        var _ = Math.floor(f / M), I = new Date(f * 1e3), T = I.getUTCMinutes(), O = I.getSeconds(), j = f % 1, V = "";
        return l(j) > 0 && (l(j) > 2 ? V = j.toFixed(2) : V = String(j), V = "." + V.split(".")[1]), (_ + ":" + T + ":" + O).replace(/\b\d\b/g, "0$&") + V;
      }
      function w(f) {
        if (!f || f <= 0)
          return "PT0S";
        var _ = "P", I = f;
        for (var T in o) {
          var O = o[T] || 1, j = Math.floor(I / O);
          I = I % O, l(I) > 2 && (I = Number(Number(I).toFixed(2))), T === "S" && I > 0 && (j += I), j && ((_.indexOf("D") > 0 || T === "H" || T === "M" || T === "S") && _.indexOf("T") === -1 && (_ += "T"), _ += "".concat(j).concat(T));
        }
        return _;
      }
      function g(f, _) {
        if ((typeof f == "number" || typeof f == "boolean") && (f = String(f)), typeof _ == "string" && (_ = new RegExp(_)), !f || !f.match(_))
          return 0;
        var I = f.split(":"), T = Number(I[0]), O = Number(I[1]), j = Number(I[2]);
        return T * 3600 + O * 60 + j;
      }
      function A(f, _) {
        if (typeof _ == "string" && (_ = new RegExp(_)), !f || !f.match(_))
          return 0;
        var I = new RegExp(_).exec(f) || [], T = I[1];
        I[2];
        var O = I[4], j = I[5], V = I[6], Y = I[7], W = 0;
        return W += Number(Y) || 0, W += Number(V) * 60 || 0, W += Number(j) * 3600 || 0, W += Number(O) * 86400 || 0, W += Number(T) * 31536e3 || 0, W;
      }
      function L(f, _, I) {
        var T = typeof I == "string" ? new RegExp(I) : I;
        return w(A(f, T) + A(_, T));
      }
      function b(f, _, I) {
        return typeof I == "string" && (I = new RegExp(I)), C(g(f, I) + g(_, I));
      }
      function a(f) {
        var _ = {};
        function I(T, O) {
          if (Object(T) !== T)
            _[O] = T;
          else if (Array.isArray(T))
            for (var j = 0, V = T.length; j < V; j++)
              I(T[j], O + "[" + j + "]"), V === 0 && (_[O] = []);
          else {
            var Y = !0;
            for (var W in T)
              ({}).hasOwnProperty.call(T, W) && (Y = !1, I(T[W], O ? O + "." + W : W));
            Y && O && (_[O] = {});
          }
        }
        return I(f, ""), _;
      }
      function u(f) {
        if (Object(f) !== f || Array.isArray(f))
          return f;
        var _ = /\.?([^.[\]]+)|\[(\d+)]/g, I = {};
        for (var T in f)
          if ({}.hasOwnProperty.call(f, T)) {
            for (var O = I, j = "", V = _.exec(T); V; )
              O = O[j] || (O[j] = V[2] ? [] : {}), j = V[2] || V[1] || "", V = _.exec(T);
            O[j] = f[T];
          }
        return I[""] || I;
      }
      function l(f) {
        if (Math.floor(f) === f || String(f).indexOf(".") < 0)
          return 0;
        var _ = f.toString().split(".")[1];
        return (_ == null ? void 0 : _.length) || 0;
      }
      function n(f, _, I) {
        var T = 20, O = "";
        O += f;
        for (var j = T - O.length, V = 0; V < j; V++)
          O += " ";
        if (O += ": ", I) {
          var Y = 70;
          O += I, j = Y - O.length;
          for (var W = 0; W < j; W++)
            O += " ";
        }
        return _ && (O += _), O;
      }
      function m(f, _) {
        return (f == null ? void 0 : f.match(_)) !== null;
      }
    }
  ),
  /***/
  635: (
    /***/
    function(B, N, c) {
      c.r(N), c.d(N, {
        /* harmony export */
        __addDisposableResource: function() {
          return (
            /* binding */
            J
          );
        },
        /* harmony export */
        __assign: function() {
          return (
            /* binding */
            M
          );
        },
        /* harmony export */
        __asyncDelegator: function() {
          return (
            /* binding */
            V
          );
        },
        /* harmony export */
        __asyncGenerator: function() {
          return (
            /* binding */
            j
          );
        },
        /* harmony export */
        __asyncValues: function() {
          return (
            /* binding */
            Y
          );
        },
        /* harmony export */
        __await: function() {
          return (
            /* binding */
            O
          );
        },
        /* harmony export */
        __awaiter: function() {
          return (
            /* binding */
            a
          );
        },
        /* harmony export */
        __classPrivateFieldGet: function() {
          return (
            /* binding */
            ee
          );
        },
        /* harmony export */
        __classPrivateFieldIn: function() {
          return (
            /* binding */
            q
          );
        },
        /* harmony export */
        __classPrivateFieldSet: function() {
          return (
            /* binding */
            te
          );
        },
        /* harmony export */
        __createBinding: function() {
          return (
            /* binding */
            l
          );
        },
        /* harmony export */
        __decorate: function() {
          return (
            /* binding */
            o
          );
        },
        /* harmony export */
        __disposeResources: function() {
          return (
            /* binding */
            S
          );
        },
        /* harmony export */
        __esDecorate: function() {
          return (
            /* binding */
            w
          );
        },
        /* harmony export */
        __exportStar: function() {
          return (
            /* binding */
            n
          );
        },
        /* harmony export */
        __extends: function() {
          return (
            /* binding */
            x
          );
        },
        /* harmony export */
        __generator: function() {
          return (
            /* binding */
            u
          );
        },
        /* harmony export */
        __importDefault: function() {
          return (
            /* binding */
            k
          );
        },
        /* harmony export */
        __importStar: function() {
          return (
            /* binding */
            X
          );
        },
        /* harmony export */
        __makeTemplateObject: function() {
          return (
            /* binding */
            W
          );
        },
        /* harmony export */
        __metadata: function() {
          return (
            /* binding */
            b
          );
        },
        /* harmony export */
        __param: function() {
          return (
            /* binding */
            C
          );
        },
        /* harmony export */
        __propKey: function() {
          return (
            /* binding */
            A
          );
        },
        /* harmony export */
        __read: function() {
          return (
            /* binding */
            f
          );
        },
        /* harmony export */
        __rest: function() {
          return (
            /* binding */
            i
          );
        },
        /* harmony export */
        __runInitializers: function() {
          return (
            /* binding */
            g
          );
        },
        /* harmony export */
        __setFunctionName: function() {
          return (
            /* binding */
            L
          );
        },
        /* harmony export */
        __spread: function() {
          return (
            /* binding */
            _
          );
        },
        /* harmony export */
        __spreadArray: function() {
          return (
            /* binding */
            T
          );
        },
        /* harmony export */
        __spreadArrays: function() {
          return (
            /* binding */
            I
          );
        },
        /* harmony export */
        __values: function() {
          return (
            /* binding */
            m
          );
        }
        /* harmony export */
      });
      var p = function(t, d) {
        return p = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(v, E) {
          v.__proto__ = E;
        } || function(v, E) {
          for (var h in E) Object.prototype.hasOwnProperty.call(E, h) && (v[h] = E[h]);
        }, p(t, d);
      };
      function x(t, d) {
        if (typeof d != "function" && d !== null)
          throw new TypeError("Class extends value " + String(d) + " is not a constructor or null");
        p(t, d);
        function v() {
          this.constructor = t;
        }
        t.prototype = d === null ? Object.create(d) : (v.prototype = d.prototype, new v());
      }
      var M = function() {
        return M = Object.assign || function(d) {
          for (var v, E = 1, h = arguments.length; E < h; E++) {
            v = arguments[E];
            for (var r in v) Object.prototype.hasOwnProperty.call(v, r) && (d[r] = v[r]);
          }
          return d;
        }, M.apply(this, arguments);
      };
      function i(t, d) {
        var v = {};
        for (var E in t) Object.prototype.hasOwnProperty.call(t, E) && d.indexOf(E) < 0 && (v[E] = t[E]);
        if (t != null && typeof Object.getOwnPropertySymbols == "function")
          for (var h = 0, E = Object.getOwnPropertySymbols(t); h < E.length; h++)
            d.indexOf(E[h]) < 0 && Object.prototype.propertyIsEnumerable.call(t, E[h]) && (v[E[h]] = t[E[h]]);
        return v;
      }
      function o(t, d, v, E) {
        var h = arguments.length, r = h < 3 ? d : E === null ? E = Object.getOwnPropertyDescriptor(d, v) : E, e;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") r = Reflect.decorate(t, d, v, E);
        else for (var s = t.length - 1; s >= 0; s--) (e = t[s]) && (r = (h < 3 ? e(r) : h > 3 ? e(d, v, r) : e(d, v)) || r);
        return h > 3 && r && Object.defineProperty(d, v, r), r;
      }
      function C(t, d) {
        return function(v, E) {
          d(v, E, t);
        };
      }
      function w(t, d, v, E, h, r) {
        function e(Z) {
          if (Z !== void 0 && typeof Z != "function") throw new TypeError("Function expected");
          return Z;
        }
        for (var s = E.kind, R = s === "getter" ? "get" : s === "setter" ? "set" : "value", y = !d && t ? E.static ? t : t.prototype : null, P = d || (y ? Object.getOwnPropertyDescriptor(y, E.name) : {}), D, z = !1, U = v.length - 1; U >= 0; U--) {
          var G = {};
          for (var K in E) G[K] = K === "access" ? {} : E[K];
          for (var K in E.access) G.access[K] = E.access[K];
          G.addInitializer = function(Z) {
            if (z) throw new TypeError("Cannot add initializers after decoration has completed");
            r.push(e(Z || null));
          };
          var $ = (0, v[U])(s === "accessor" ? { get: P.get, set: P.set } : P[R], G);
          if (s === "accessor") {
            if ($ === void 0) continue;
            if ($ === null || typeof $ != "object") throw new TypeError("Object expected");
            (D = e($.get)) && (P.get = D), (D = e($.set)) && (P.set = D), (D = e($.init)) && h.unshift(D);
          } else (D = e($)) && (s === "field" ? h.unshift(D) : P[R] = D);
        }
        y && Object.defineProperty(y, E.name, P), z = !0;
      }
      function g(t, d, v) {
        for (var E = arguments.length > 2, h = 0; h < d.length; h++)
          v = E ? d[h].call(t, v) : d[h].call(t);
        return E ? v : void 0;
      }
      function A(t) {
        return typeof t == "symbol" ? t : "".concat(t);
      }
      function L(t, d, v) {
        return typeof d == "symbol" && (d = d.description ? "[".concat(d.description, "]") : ""), Object.defineProperty(t, "name", { configurable: !0, value: v ? "".concat(v, " ", d) : d });
      }
      function b(t, d) {
        if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(t, d);
      }
      function a(t, d, v, E) {
        function h(r) {
          return r instanceof v ? r : new v(function(e) {
            e(r);
          });
        }
        return new (v || (v = Promise))(function(r, e) {
          function s(P) {
            try {
              y(E.next(P));
            } catch (D) {
              e(D);
            }
          }
          function R(P) {
            try {
              y(E.throw(P));
            } catch (D) {
              e(D);
            }
          }
          function y(P) {
            P.done ? r(P.value) : h(P.value).then(s, R);
          }
          y((E = E.apply(t, d || [])).next());
        });
      }
      function u(t, d) {
        var v = { label: 0, sent: function() {
          if (r[0] & 1) throw r[1];
          return r[1];
        }, trys: [], ops: [] }, E, h, r, e = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
        return e.next = s(0), e.throw = s(1), e.return = s(2), typeof Symbol == "function" && (e[Symbol.iterator] = function() {
          return this;
        }), e;
        function s(y) {
          return function(P) {
            return R([y, P]);
          };
        }
        function R(y) {
          if (E) throw new TypeError("Generator is already executing.");
          for (; e && (e = 0, y[0] && (v = 0)), v; ) try {
            if (E = 1, h && (r = y[0] & 2 ? h.return : y[0] ? h.throw || ((r = h.return) && r.call(h), 0) : h.next) && !(r = r.call(h, y[1])).done) return r;
            switch (h = 0, r && (y = [y[0] & 2, r.value]), y[0]) {
              case 0:
              case 1:
                r = y;
                break;
              case 4:
                return v.label++, { value: y[1], done: !1 };
              case 5:
                v.label++, h = y[1], y = [0];
                continue;
              case 7:
                y = v.ops.pop(), v.trys.pop();
                continue;
              default:
                if (r = v.trys, !(r = r.length > 0 && r[r.length - 1]) && (y[0] === 6 || y[0] === 2)) {
                  v = 0;
                  continue;
                }
                if (y[0] === 3 && (!r || y[1] > r[0] && y[1] < r[3])) {
                  v.label = y[1];
                  break;
                }
                if (y[0] === 6 && v.label < r[1]) {
                  v.label = r[1], r = y;
                  break;
                }
                if (r && v.label < r[2]) {
                  v.label = r[2], v.ops.push(y);
                  break;
                }
                r[2] && v.ops.pop(), v.trys.pop();
                continue;
            }
            y = d.call(t, v);
          } catch (P) {
            y = [6, P], h = 0;
          } finally {
            E = r = 0;
          }
          if (y[0] & 5) throw y[1];
          return { value: y[0] ? y[1] : void 0, done: !0 };
        }
      }
      var l = Object.create ? function(t, d, v, E) {
        E === void 0 && (E = v);
        var h = Object.getOwnPropertyDescriptor(d, v);
        (!h || ("get" in h ? !d.__esModule : h.writable || h.configurable)) && (h = { enumerable: !0, get: function() {
          return d[v];
        } }), Object.defineProperty(t, E, h);
      } : function(t, d, v, E) {
        E === void 0 && (E = v), t[E] = d[v];
      };
      function n(t, d) {
        for (var v in t) v !== "default" && !Object.prototype.hasOwnProperty.call(d, v) && l(d, t, v);
      }
      function m(t) {
        var d = typeof Symbol == "function" && Symbol.iterator, v = d && t[d], E = 0;
        if (v) return v.call(t);
        if (t && typeof t.length == "number") return {
          next: function() {
            return t && E >= t.length && (t = void 0), { value: t && t[E++], done: !t };
          }
        };
        throw new TypeError(d ? "Object is not iterable." : "Symbol.iterator is not defined.");
      }
      function f(t, d) {
        var v = typeof Symbol == "function" && t[Symbol.iterator];
        if (!v) return t;
        var E = v.call(t), h, r = [], e;
        try {
          for (; (d === void 0 || d-- > 0) && !(h = E.next()).done; ) r.push(h.value);
        } catch (s) {
          e = { error: s };
        } finally {
          try {
            h && !h.done && (v = E.return) && v.call(E);
          } finally {
            if (e) throw e.error;
          }
        }
        return r;
      }
      function _() {
        for (var t = [], d = 0; d < arguments.length; d++)
          t = t.concat(f(arguments[d]));
        return t;
      }
      function I() {
        for (var t = 0, d = 0, v = arguments.length; d < v; d++) t += arguments[d].length;
        for (var E = Array(t), h = 0, d = 0; d < v; d++)
          for (var r = arguments[d], e = 0, s = r.length; e < s; e++, h++)
            E[h] = r[e];
        return E;
      }
      function T(t, d, v) {
        if (v || arguments.length === 2) for (var E = 0, h = d.length, r; E < h; E++)
          (r || !(E in d)) && (r || (r = Array.prototype.slice.call(d, 0, E)), r[E] = d[E]);
        return t.concat(r || Array.prototype.slice.call(d));
      }
      function O(t) {
        return this instanceof O ? (this.v = t, this) : new O(t);
      }
      function j(t, d, v) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var E = v.apply(t, d || []), h, r = [];
        return h = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", e), h[Symbol.asyncIterator] = function() {
          return this;
        }, h;
        function e(U) {
          return function(G) {
            return Promise.resolve(G).then(U, D);
          };
        }
        function s(U, G) {
          E[U] && (h[U] = function(K) {
            return new Promise(function($, Z) {
              r.push([U, K, $, Z]) > 1 || R(U, K);
            });
          }, G && (h[U] = G(h[U])));
        }
        function R(U, G) {
          try {
            y(E[U](G));
          } catch (K) {
            z(r[0][3], K);
          }
        }
        function y(U) {
          U.value instanceof O ? Promise.resolve(U.value.v).then(P, D) : z(r[0][2], U);
        }
        function P(U) {
          R("next", U);
        }
        function D(U) {
          R("throw", U);
        }
        function z(U, G) {
          U(G), r.shift(), r.length && R(r[0][0], r[0][1]);
        }
      }
      function V(t) {
        var d, v;
        return d = {}, E("next"), E("throw", function(h) {
          throw h;
        }), E("return"), d[Symbol.iterator] = function() {
          return this;
        }, d;
        function E(h, r) {
          d[h] = t[h] ? function(e) {
            return (v = !v) ? { value: O(t[h](e)), done: !1 } : r ? r(e) : e;
          } : r;
        }
      }
      function Y(t) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var d = t[Symbol.asyncIterator], v;
        return d ? d.call(t) : (t = typeof m == "function" ? m(t) : t[Symbol.iterator](), v = {}, E("next"), E("throw"), E("return"), v[Symbol.asyncIterator] = function() {
          return this;
        }, v);
        function E(r) {
          v[r] = t[r] && function(e) {
            return new Promise(function(s, R) {
              e = t[r](e), h(s, R, e.done, e.value);
            });
          };
        }
        function h(r, e, s, R) {
          Promise.resolve(R).then(function(y) {
            r({ value: y, done: s });
          }, e);
        }
      }
      function W(t, d) {
        return Object.defineProperty ? Object.defineProperty(t, "raw", { value: d }) : t.raw = d, t;
      }
      var H = Object.create ? function(t, d) {
        Object.defineProperty(t, "default", { enumerable: !0, value: d });
      } : function(t, d) {
        t.default = d;
      };
      function X(t) {
        if (t && t.__esModule) return t;
        var d = {};
        if (t != null) for (var v in t) v !== "default" && Object.prototype.hasOwnProperty.call(t, v) && l(d, t, v);
        return H(d, t), d;
      }
      function k(t) {
        return t && t.__esModule ? t : { default: t };
      }
      function ee(t, d, v, E) {
        if (v === "a" && !E) throw new TypeError("Private accessor was defined without a getter");
        if (typeof d == "function" ? t !== d || !E : !d.has(t)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
        return v === "m" ? E : v === "a" ? E.call(t) : E ? E.value : d.get(t);
      }
      function te(t, d, v, E, h) {
        if (E === "m") throw new TypeError("Private method is not writable");
        if (E === "a" && !h) throw new TypeError("Private accessor was defined without a setter");
        if (typeof d == "function" ? t !== d || !h : !d.has(t)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
        return E === "a" ? h.call(t, v) : h ? h.value = v : d.set(t, v), v;
      }
      function q(t, d) {
        if (d === null || typeof d != "object" && typeof d != "function") throw new TypeError("Cannot use 'in' operator on non-object");
        return typeof t == "function" ? d === t : t.has(d);
      }
      function J(t, d, v) {
        if (d != null) {
          if (typeof d != "object" && typeof d != "function") throw new TypeError("Object expected.");
          var E, h;
          if (v) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            E = d[Symbol.asyncDispose];
          }
          if (E === void 0) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            E = d[Symbol.dispose], v && (h = E);
          }
          if (typeof E != "function") throw new TypeError("Object not disposable.");
          h && (E = function() {
            try {
              h.call(this);
            } catch (r) {
              return Promise.reject(r);
            }
          }), t.stack.push({ value: d, dispose: E, async: v });
        } else v && t.stack.push({ async: !0 });
        return d;
      }
      var F = typeof SuppressedError == "function" ? SuppressedError : function(t, d, v) {
        var E = new Error(v);
        return E.name = "SuppressedError", E.error = t, E.suppressed = d, E;
      };
      function S(t) {
        function d(r) {
          t.error = t.hasError ? new F(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
        }
        var v, E = 0;
        function h() {
          for (; v = t.stack.pop(); )
            try {
              if (!v.async && E === 1) return E = 0, t.stack.push(v), Promise.resolve().then(h);
              if (v.dispose) {
                var r = v.dispose.call(v.value);
                if (v.async) return E |= 2, Promise.resolve(r).then(h, function(e) {
                  return d(e), h();
                });
              } else E |= 1;
            } catch (e) {
              d(e);
            }
          if (E === 1) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
          if (t.hasError) throw t.error;
        }
        return h();
      }
      N.default = {
        __extends: x,
        __assign: M,
        __rest: i,
        __decorate: o,
        __param: C,
        __metadata: b,
        __awaiter: a,
        __generator: u,
        __createBinding: l,
        __exportStar: n,
        __values: m,
        __read: f,
        __spread: _,
        __spreadArrays: I,
        __spreadArray: T,
        __await: O,
        __asyncGenerator: j,
        __asyncDelegator: V,
        __asyncValues: Y,
        __makeTemplateObject: W,
        __importStar: X,
        __importDefault: k,
        __classPrivateFieldGet: ee,
        __classPrivateFieldSet: te,
        __classPrivateFieldIn: q,
        __addDisposableResource: J,
        __disposeResources: S
      };
    }
  )
  /******/
}, ne = {};
function Q(B) {
  var N = ne[B];
  if (N !== void 0)
    return N.exports;
  var c = ne[B] = {
    /******/
    // no module.id needed
    /******/
    // no module.loaded needed
    /******/
    exports: {}
    /******/
  };
  return le[B](c, c.exports, Q), c.exports;
}
(function() {
  Q.d = function(B, N) {
    for (var c in N)
      Q.o(N, c) && !Q.o(B, c) && Object.defineProperty(B, c, { enumerable: !0, get: N[c] });
  };
})();
(function() {
  Q.o = function(B, N) {
    return Object.prototype.hasOwnProperty.call(B, N);
  };
})();
(function() {
  Q.r = function(B) {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(B, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(B, "__esModule", { value: !0 });
  };
})();
var re = {};
Q.r(re);
Q.d(re, {
  /* harmony export */
  AICC: function() {
    return (
      /* reexport safe */
      ue.AICC
    );
  },
  /* harmony export */
  Scorm12API: function() {
    return (
      /* reexport safe */
      _e.Scorm12API
    );
  },
  /* harmony export */
  Scorm2004API: function() {
    return (
      /* reexport safe */
      fe.Scorm2004API
    );
  }
  /* harmony export */
});
var ue = Q(916), _e = Q(941), fe = Q(809), ie = re.AICC, oe = re.Scorm12API, se = re.Scorm2004API;
(function() {
  if (typeof window < "u") {
    let B = function() {
      if (!window.ScormBridge || !window.ScormBridge.dialogService)
        return;
      const N = window.ScormBridge.dialogService, c = window.alert, p = window.confirm, x = window.prompt;
      window.alert = function(M) {
        console.log("[ScormAgain] Custom alert called:", M), N ? N.invokeMethodAsync("ShowAlertAsync", String(M)).catch((i) => {
          console.error("[ScormAgain] Alert dialog error:", i), c(M);
        }) : c(M);
      }, window.confirm = function(M) {
        if (console.log("[ScormAgain] Custom confirm called:", M), N) {
          let i = !1, o = !1;
          return N.invokeMethodAsync("ShowConfirmAsync", String(M)).then((C) => {
            i = C === !0, o = !0;
          }).catch((C) => {
            console.error("[ScormAgain] Confirm dialog error:", C), o = !0, i = p(M);
          }), o ? i : (console.warn("[ScormAgain] Confirm dialog timeout, using fallback"), p(M));
        } else
          return p(M);
      }, window.prompt = function(M, i) {
        if (console.log("[ScormAgain] Custom prompt called:", M, i), N) {
          let o = null, C = !1;
          return N.invokeMethodAsync("ShowPromptAsync", String(M), i || null).then((w) => {
            o = w, C = !0;
          }).catch((w) => {
            console.error("[ScormAgain] Prompt dialog error:", w), C = !0, o = x(M, i);
          }), C ? o : (console.warn("[ScormAgain] Prompt dialog timeout, using fallback"), x(M, i));
        } else
          return x(M, i);
      }, console.log("[ScormAgain] Dialog overrides applied");
    };
    if (window.AiccAPI = ie, window.AICC = ie, window.Scorm12API = oe, window.Scorm2004API = se, window.ScormAgain = {
      AiccAPI: ie,
      AICC: ie,
      Scorm12API: oe,
      Scorm2004API: se
    }, B(), window.ScormBridge)
      if (window.ScormBridge.dialogService)
        B();
      else {
        const N = setInterval(function() {
          window.ScormBridge && window.ScormBridge.dialogService && (B(), clearInterval(N));
        }, 100);
        setTimeout(function() {
          clearInterval(N);
        }, 1e4);
      }
    window.ScormAgainSetupDialogs = B;
  }
})();
export {
  ie as AICC,
  ie as AiccAPI,
  oe as Scorm12API,
  se as Scorm2004API
};
//# sourceMappingURL=scorm-again-build-library.js.map
