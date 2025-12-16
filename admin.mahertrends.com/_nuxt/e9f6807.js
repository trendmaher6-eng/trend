/*! For license information please see LICENSES */
(window.webpackJsonp = window.webpackJsonp || []).push([
    [207], {
        644: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            }));
            var o = n(32),
                r = n(81),
                c = n(59),
                d = n(208);
            class l {
                constructor(e, t) {
                    this._delegate = e, this.firebase = t, Object(c._addComponent)(e, new r.a("app-compat", (() => this), "PUBLIC")), this.container = e.container
                }
                get automaticDataCollectionEnabled() {
                    return this._delegate.automaticDataCollectionEnabled
                }
                set automaticDataCollectionEnabled(e) {
                    this._delegate.automaticDataCollectionEnabled = e
                }
                get name() {
                    return this._delegate.name
                }
                get options() {
                    return this._delegate.options
                }
                delete() {
                    return new Promise((e => {
                        this._delegate.checkDestroyed(), e()
                    })).then((() => (this.firebase.INTERNAL.removeApp(this.name), Object(c.deleteApp)(this._delegate))))
                }
                _getService(e, t = c._DEFAULT_ENTRY_NAME) {
                    var n;
                    this._delegate.checkDestroyed();
                    const o = this._delegate.container.getProvider(e);
                    return o.isInitialized() || "EXPLICIT" !== (null === (n = o.getComponent()) || void 0 === n ? void 0 : n.instantiationMode) || o.initialize(), o.getImmediate({
                        identifier: t
                    })
                }
                _removeServiceInstance(e, t = c._DEFAULT_ENTRY_NAME) {
                    this._delegate.container.getProvider(e).clearInstance(t)
                }
                _addComponent(component) {
                    Object(c._addComponent)(this._delegate, component)
                }
                _addOrOverwriteComponent(component) {
                    Object(c._addOrOverwriteComponent)(this._delegate, component)
                }
                toJSON() {
                    return {
                        name: this.name,
                        automaticDataCollectionEnabled: this.automaticDataCollectionEnabled,
                        options: this.options
                    }
                }
            }
            const f = {
                    "no-app": "No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()",
                    "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance."
                },
                h = new o.b("app-compat", "Firebase", f);
            const m = function e() {
                    const t = function(e) {
                        const t = {},
                            n = {
                                __esModule: !0,
                                initializeApp: function(r, d = {}) {
                                    const l = c.initializeApp(r, d);
                                    if (Object(o.f)(t, l.name)) return t[l.name];
                                    const f = new e(l, n);
                                    return t[l.name] = f, f
                                },
                                app: r,
                                registerVersion: c.registerVersion,
                                setLogLevel: c.setLogLevel,
                                onLog: c.onLog,
                                apps: null,
                                SDK_VERSION: c.SDK_VERSION,
                                INTERNAL: {
                                    registerComponent: function(component) {
                                        const t = component.name,
                                            d = t.replace("-compat", "");
                                        if (c._registerComponent(component) && "PUBLIC" === component.type) {
                                            const c = (e = r()) => {
                                                if ("function" != typeof e[d]) throw h.create("invalid-app-argument", {
                                                    appName: t
                                                });
                                                return e[d]()
                                            };
                                            void 0 !== component.serviceProps && Object(o.i)(c, component.serviceProps), n[d] = c, e.prototype[d] = function(...e) {
                                                return this._getService.bind(this, t).apply(this, component.multipleInstances ? e : [])
                                            }
                                        }
                                        return "PUBLIC" === component.type ? n[d] : null
                                    },
                                    removeApp: function(e) {
                                        delete t[e]
                                    },
                                    useAsService: function(e, t) {
                                        return "serverAuth" === t ? null : t
                                    },
                                    modularAPIs: c
                                }
                            };

                        function r(e) {
                            if (e = e || c._DEFAULT_ENTRY_NAME, !Object(o.f)(t, e)) throw h.create("no-app", {
                                appName: e
                            });
                            return t[e]
                        }
                        return n.default = n, Object.defineProperty(n, "apps", {
                            get: function() {
                                return Object.keys(t).map((e => t[e]))
                            }
                        }), r.App = e, n
                    }(l);
                    return t.INTERNAL = Object.assign(Object.assign({}, t.INTERNAL), {
                        createFirebaseNamespace: e,
                        extendNamespace: function(e) {
                            Object(o.i)(t, e)
                        },
                        createSubscribe: o.g,
                        ErrorFactory: o.b,
                        deepExtend: o.i
                    }), t
                }(),
                w = new d.a("@firebase/app-compat");
            if (Object(o.k)() && void 0 !== self.firebase) {
                w.warn("\n    Warning: Firebase is already defined in the global scope. Please make sure\n    Firebase library is only loaded once.\n  ");
                const e = self.firebase.SDK_VERSION;
                e && e.indexOf("LITE") >= 0 && w.warn("\n    Warning: You are trying to load Firebase while using Firebase Performance standalone script.\n    You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.\n    ")
            }
            const v = m;
            var y;
            Object(c.registerVersion)("@firebase/app-compat", "0.1.34", y)
        },
        876: function(e, t, n) {
            "use strict";
            n.r(t);
            var o = n(644),
                r = n(81),
                c = n(306),
                d = n(32),
                l = (n(398), n(93)),
                f = n(59);
            const h = "BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",
                m = "FCM_MSG";
            var w, v;

            function y(e) {
                const t = new Uint8Array(e);
                return btoa(String.fromCharCode(...t)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
            }

            function k(e) {
                const t = (e + "=".repeat((4 - e.length % 4) % 4)).replace(/\-/g, "+").replace(/_/g, "/"),
                    n = atob(t),
                    o = new Uint8Array(n.length);
                for (let i = 0; i < n.length; ++i) o[i] = n.charCodeAt(i);
                return o
            }! function(e) {
                e[e.DATA_MESSAGE = 1] = "DATA_MESSAGE", e[e.DISPLAY_NOTIFICATION = 3] = "DISPLAY_NOTIFICATION"
            }(w || (w = {})),
            function(e) {
                e.PUSH_RECEIVED = "push-received", e.NOTIFICATION_CLICKED = "notification-clicked"
            }(v || (v = {}));
            const _ = "fcm_token_details_db",
                I = "fcm_token_object_Store";
            const S = "firebase-messaging-store";
            let O = null;

            function T() {
                return O || (O = Object(l.b)("firebase-messaging-database", 1, {
                    upgrade: (e, t) => {
                        if (0 === t) e.createObjectStore(S)
                    }
                })), O
            }
            async function A(e) {
                const t = C(e),
                    n = await T(),
                    o = await n.transaction(S).objectStore(S).get(t);
                if (o) return o; {
                    const t = await async function(e) {
                        if ("databases" in indexedDB) {
                            const e = (await indexedDB.databases()).map((e => e.name));
                            if (!e.includes(_)) return null
                        }
                        let t = null;
                        return (await Object(l.b)(_, 5, {
                                upgrade: async (n, o, r, c) => {
                                    var d;
                                    if (o < 2) return;
                                    if (!n.objectStoreNames.contains(I)) return;
                                    const l = c.objectStore(I),
                                        f = await l.index("fcmSenderId").get(e);
                                    if (await l.clear(), f)
                                        if (2 === o) {
                                            const e = f;
                                            if (!e.auth || !e.p256dh || !e.endpoint) return;
                                            t = {
                                                token: e.fcmToken,
                                                createTime: null !== (d = e.createTime) && void 0 !== d ? d : Date.now(),
                                                subscriptionOptions: {
                                                    auth: e.auth,
                                                    p256dh: e.p256dh,
                                                    endpoint: e.endpoint,
                                                    swScope: e.swScope,
                                                    vapidKey: "string" == typeof e.vapidKey ? e.vapidKey : y(e.vapidKey)
                                                }
                                            }
                                        } else if (3 === o) {
                                        const e = f;
                                        t = {
                                            token: e.fcmToken,
                                            createTime: e.createTime,
                                            subscriptionOptions: {
                                                auth: y(e.auth),
                                                p256dh: y(e.p256dh),
                                                endpoint: e.endpoint,
                                                swScope: e.swScope,
                                                vapidKey: y(e.vapidKey)
                                            }
                                        }
                                    } else if (4 === o) {
                                        const e = f;
                                        t = {
                                            token: e.fcmToken,
                                            createTime: e.createTime,
                                            subscriptionOptions: {
                                                auth: y(e.auth),
                                                p256dh: y(e.p256dh),
                                                endpoint: e.endpoint,
                                                swScope: e.swScope,
                                                vapidKey: y(e.vapidKey)
                                            }
                                        }
                                    }
                                }
                            })).close(), await Object(l.a)(_), await Object(l.a)("fcm_vapid_details_db"), await Object(l.a)("undefined"),
                            function(e) {
                                if (!e || !e.subscriptionOptions) return !1;
                                const {
                                    subscriptionOptions: t
                                } = e;
                                return "number" == typeof e.createTime && e.createTime > 0 && "string" == typeof e.token && e.token.length > 0 && "string" == typeof t.auth && t.auth.length > 0 && "string" == typeof t.p256dh && t.p256dh.length > 0 && "string" == typeof t.endpoint && t.endpoint.length > 0 && "string" == typeof t.swScope && t.swScope.length > 0 && "string" == typeof t.vapidKey && t.vapidKey.length > 0
                            }(t) ? t : null
                    }(e.appConfig.senderId);
                    if (t) return await j(e, t), t
                }
            }
            async function j(e, t) {
                const n = C(e),
                    o = (await T()).transaction(S, "readwrite");
                return await o.objectStore(S).put(t, n), await o.done, t
            }

            function C({
                appConfig: e
            }) {
                return e.appId
            }
            const E = {
                    "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
                    "only-available-in-window": "This method is available in a Window context.",
                    "only-available-in-sw": "This method is available in a service worker context.",
                    "permission-default": "The notification permission was not granted and dismissed instead.",
                    "permission-blocked": "The notification permission was not granted and blocked instead.",
                    "unsupported-browser": "This browser doesn't support the API's required to use the Firebase SDK.",
                    "indexed-db-unsupported": "This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)",
                    "failed-service-worker-registration": "We are unable to register the default service worker. {$browserErrorMessage}",
                    "token-subscribe-failed": "A problem occurred while subscribing the user to FCM: {$errorInfo}",
                    "token-subscribe-no-token": "FCM returned no token when subscribing the user to push.",
                    "token-unsubscribe-failed": "A problem occurred while unsubscribing the user from FCM: {$errorInfo}",
                    "token-update-failed": "A problem occurred while updating the user from FCM: {$errorInfo}",
                    "token-update-no-token": "FCM returned no token when updating the user to push.",
                    "use-sw-after-get-token": "The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.",
                    "invalid-sw-registration": "The input to useServiceWorker() must be a ServiceWorkerRegistration.",
                    "invalid-bg-handler": "The input to setBackgroundMessageHandler() must be a function.",
                    "invalid-vapid-key": "The public VAPID key must be a string.",
                    "use-vapid-key-after-get-token": "The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."
                },
                N = new d.b("messaging", "Messaging", E);
            async function D(e, t) {
                var n;
                const o = {
                    method: "DELETE",
                    headers: await P(e)
                };
                try {
                    const n = await fetch(`${M(e.appConfig)}/${t}`, o),
                        r = await n.json();
                    if (r.error) {
                        const e = r.error.message;
                        throw N.create("token-unsubscribe-failed", {
                            errorInfo: e
                        })
                    }
                } catch (e) {
                    throw N.create("token-unsubscribe-failed", {
                        errorInfo: null === (n = e) || void 0 === n ? void 0 : n.toString()
                    })
                }
            }

            function M({
                projectId: e
            }) {
                return `https://fcmregistrations.googleapis.com/v1/projects/${e}/registrations`
            }
            async function P({
                appConfig: e,
                installations: t
            }) {
                const n = await t.getToken();
                return new Headers({
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "x-goog-api-key": e.apiKey,
                    "x-goog-firebase-installations-auth": `FIS ${n}`
                })
            }

            function K({
                p256dh: e,
                auth: t,
                endpoint: n,
                vapidKey: o
            }) {
                const body = {
                    web: {
                        endpoint: n,
                        auth: t,
                        p256dh: e
                    }
                };
                return o !== h && (body.web.applicationPubKey = o), body
            }
            async function L(e) {
                const t = await async function(e, t) {
                        const n = await e.pushManager.getSubscription();
                        if (n) return n;
                        return e.pushManager.subscribe({
                            userVisibleOnly: !0,
                            applicationServerKey: k(t)
                        })
                    }(e.swRegistration, e.vapidKey),
                    n = {
                        vapidKey: e.vapidKey,
                        swScope: e.swRegistration.scope,
                        endpoint: t.endpoint,
                        auth: y(t.getKey("auth")),
                        p256dh: y(t.getKey("p256dh"))
                    },
                    o = await A(e.firebaseDependencies);
                if (o) {
                    if (function(e, t) {
                            const n = t.vapidKey === e.vapidKey,
                                o = t.endpoint === e.endpoint,
                                r = t.auth === e.auth,
                                c = t.p256dh === e.p256dh;
                            return n && o && r && c
                        }(o.subscriptionOptions, n)) return Date.now() >= o.createTime + 6048e5 ? async function(e, t) {
                        try {
                            const n = await async function(e, t) {
                                    var n;
                                    const o = await P(e),
                                        body = K(t.subscriptionOptions),
                                        r = {
                                            method: "PATCH",
                                            headers: o,
                                            body: JSON.stringify(body)
                                        };
                                    let c;
                                    try {
                                        const n = await fetch(`${M(e.appConfig)}/${t.token}`, r);
                                        c = await n.json()
                                    } catch (e) {
                                        throw N.create("token-update-failed", {
                                            errorInfo: null === (n = e) || void 0 === n ? void 0 : n.toString()
                                        })
                                    }
                                    if (c.error) {
                                        const e = c.error.message;
                                        throw N.create("token-update-failed", {
                                            errorInfo: e
                                        })
                                    }
                                    if (!c.token) throw N.create("token-update-no-token");
                                    return c.token
                                }(e.firebaseDependencies, t),
                                o = Object.assign(Object.assign({}, t), {
                                    token: n,
                                    createTime: Date.now()
                                });
                            return await j(e.firebaseDependencies, o), n
                        } catch (t) {
                            throw await F(e), t
                        }
                    }(e, {
                        token: o.token,
                        createTime: Date.now(),
                        subscriptionOptions: n
                    }) : o.token;
                    try {
                        await D(e.firebaseDependencies, o.token)
                    } catch (e) {
                        console.warn(e)
                    }
                    return R(e.firebaseDependencies, n)
                }
                return R(e.firebaseDependencies, n)
            }
            async function F(e) {
                const t = await A(e.firebaseDependencies);
                t && (await D(e.firebaseDependencies, t.token), await async function(e) {
                    const t = C(e),
                        n = (await T()).transaction(S, "readwrite");
                    await n.objectStore(S).delete(t), await n.done
                }(e.firebaseDependencies));
                const n = await e.swRegistration.pushManager.getSubscription();
                return !n || n.unsubscribe()
            }
            async function R(e, t) {
                const n = await async function(e, t) {
                        var n;
                        const o = await P(e),
                            body = K(t),
                            r = {
                                method: "POST",
                                headers: o,
                                body: JSON.stringify(body)
                            };
                        let c;
                        try {
                            const t = await fetch(M(e.appConfig), r);
                            c = await t.json()
                        } catch (e) {
                            throw N.create("token-subscribe-failed", {
                                errorInfo: null === (n = e) || void 0 === n ? void 0 : n.toString()
                            })
                        }
                        if (c.error) {
                            const e = c.error.message;
                            throw N.create("token-subscribe-failed", {
                                errorInfo: e
                            })
                        }
                        if (!c.token) throw N.create("token-subscribe-no-token");
                        return c.token
                    }(e, t),
                    o = {
                        token: n,
                        createTime: Date.now(),
                        subscriptionOptions: t
                    };
                return await j(e, o), o.token
            }
            async function x(e, t) {
                const n = function(e, t) {
                    var n, o;
                    const r = {};
                    e.from && (r.project_number = e.from);
                    e.fcmMessageId && (r.message_id = e.fcmMessageId);
                    r.instance_id = t, e.notification ? r.message_type = w.DISPLAY_NOTIFICATION.toString() : r.message_type = w.DATA_MESSAGE.toString();
                    r.sdk_platform = 3..toString(), r.package_name = self.origin.replace(/(^\w+:|^)\/\//, ""), !e.collapse_key || (r.collapse_key = e.collapse_key);
                    r.event = 1..toString(), !(null === (n = e.fcmOptions) || void 0 === n ? void 0 : n.analytics_label) || (r.analytics_label = null === (o = e.fcmOptions) || void 0 === o ? void 0 : o.analytics_label);
                    return r
                }(t, await e.firebaseDependencies.installations.getId());
                ! function(e, t) {
                    const n = {};
                    n.event_time_ms = Math.floor(Date.now()).toString(), n.source_extension_json_proto3 = JSON.stringify(t), e.logEvents.push(n)
                }(e, n)
            }

            function B(e, t) {
                const n = [];
                for (let i = 0; i < e.length; i++) n.push(e.charAt(i)), i < t.length && n.push(t.charAt(i));
                return n.join("")
            }
            async function U(e, t) {
                const n = function({
                    data: data
                }) {
                    if (!data) return null;
                    try {
                        return data.json()
                    } catch (e) {
                        return null
                    }
                }(e);
                if (!n) return;
                t.deliveryMetricsExportedToBigQueryEnabled && await x(t, n);
                const o = await H();
                if (function(e) {
                        return e.some((e => "visible" === e.visibilityState && !e.url.startsWith("chrome-extension://")))
                    }(o)) return function(e, t) {
                    t.isFirebaseMessaging = !0, t.messageType = v.PUSH_RECEIVED;
                    for (const n of e) n.postMessage(t)
                }(o, n);
                if (n.notification && await
                    function(e) {
                        var t;
                        const {
                            actions: n
                        } = e, {
                            maxActions: o
                        } = Notification;
                        n && o && n.length > o && console.warn(`This browser only supports ${o} actions. The remaining actions will not be displayed.`);
                        return self.registration.showNotification(null !== (t = e.title) && void 0 !== t ? t : "", e)
                    }(function(e) {
                        const t = Object.assign({}, e.notification);
                        return t.data = {
                            [m]: e
                        }, t
                    }(n)), t && t.onBackgroundMessageHandler) {
                    const e = function(e) {
                        const t = {
                            from: e.from,
                            collapseKey: e.collapse_key,
                            messageId: e.fcmMessageId
                        };
                        return function(e, t) {
                                if (!t.notification) return;
                                e.notification = {};
                                const title = t.notification.title;
                                title && (e.notification.title = title);
                                const body = t.notification.body;
                                body && (e.notification.body = body);
                                const image = t.notification.image;
                                image && (e.notification.image = image)
                            }(t, e),
                            function(e, t) {
                                t.data && (e.data = t.data)
                            }(t, e),
                            function(e, t) {
                                var n, o, r, c, d;
                                if (!t.fcmOptions && !(null === (n = t.notification) || void 0 === n ? void 0 : n.click_action)) return;
                                e.fcmOptions = {};
                                const link = null !== (r = null === (o = t.fcmOptions) || void 0 === o ? void 0 : o.link) && void 0 !== r ? r : null === (c = t.notification) || void 0 === c ? void 0 : c.click_action;
                                link && (e.fcmOptions.link = link);
                                const l = null === (d = t.fcmOptions) || void 0 === d ? void 0 : d.analytics_label;
                                l && (e.fcmOptions.analyticsLabel = l)
                            }(t, e), t
                    }(n);
                    "function" == typeof t.onBackgroundMessageHandler ? await t.onBackgroundMessageHandler(e) : t.onBackgroundMessageHandler.next(e)
                }
            }
            async function W(e) {
                var t, n;
                const o = null === (n = null === (t = e.notification) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.FCM_MSG;
                if (!o) return;
                if (e.action) return;
                e.stopImmediatePropagation(), e.notification.close();
                const link = function(e) {
                    var t, n, o;
                    const link = null !== (n = null === (t = e.fcmOptions) || void 0 === t ? void 0 : t.link) && void 0 !== n ? n : null === (o = e.notification) || void 0 === o ? void 0 : o.click_action;
                    if (link) return link;
                    return data = e.data, "object" == typeof data && data && "google.c.a.c_id" in data ? self.location.origin : null;
                    var data
                }(o);
                if (!link) return;
                const r = new URL(link, self.location.href),
                    c = new URL(self.location.origin);
                if (r.host !== c.host) return;
                let d = await async function(e) {
                    const t = await H();
                    for (const n of t) {
                        const t = new URL(n.url, self.location.href);
                        if (e.host === t.host) return n
                    }
                    return null
                }(r);
                var l;
                return d ? d = await d.focus() : (d = await self.clients.openWindow(link), await (l = 3e3, new Promise((e => {
                    setTimeout(e, l)
                })))), d ? (o.messageType = v.NOTIFICATION_CLICKED, o.isFirebaseMessaging = !0, d.postMessage(o)) : void 0
            }

            function H() {
                return self.clients.matchAll({
                    type: "window",
                    includeUncontrolled: !0
                })
            }

            function $(e) {
                return N.create("missing-app-config-values", {
                    valueName: e
                })
            }
            B("hts/frbslgigp.ogepscmv/ieo/eaylg", "tp:/ieaeogn-agolai.o/1frlglgc/o"), B("AzSCbw63g1R0nCw85jG8", "Iaya3yLKwmgvh7cF0q4");
            class V {
                constructor(e, t, n) {
                    this.deliveryMetricsExportedToBigQueryEnabled = !1, this.onBackgroundMessageHandler = null, this.onMessageHandler = null, this.logEvents = [], this.isLogServiceStarted = !1;
                    const o = function(e) {
                        if (!e || !e.options) throw $("App Configuration Object");
                        if (!e.name) throw $("App Name");
                        const t = ["projectId", "apiKey", "appId", "messagingSenderId"],
                            {
                                options: n
                            } = e;
                        for (const e of t)
                            if (!n[e]) throw $(e);
                        return {
                            appName: e.name,
                            projectId: n.projectId,
                            apiKey: n.apiKey,
                            appId: n.appId,
                            senderId: n.messagingSenderId
                        }
                    }(e);
                    this.firebaseDependencies = {
                        app: e,
                        appConfig: o,
                        installations: t,
                        analyticsProvider: n
                    }
                }
                _delete() {
                    return Promise.resolve()
                }
            }
            const G = e => {
                const t = new V(e.getProvider("app").getImmediate(), e.getProvider("installations-internal").getImmediate(), e.getProvider("analytics-internal"));
                return self.addEventListener("push", (e => {
                    e.waitUntil(U(e, t))
                })), self.addEventListener("pushsubscriptionchange", (e => {
                    e.waitUntil(async function(e, t) {
                        var n, o;
                        const {
                            newSubscription: r
                        } = e;
                        if (!r) return void await F(t);
                        const c = await A(t.firebaseDependencies);
                        await F(t), t.vapidKey = null !== (o = null === (n = null == c ? void 0 : c.subscriptionOptions) || void 0 === n ? void 0 : n.vapidKey) && void 0 !== o ? o : h, await L(t)
                    }(e, t))
                })), self.addEventListener("notificationclick", (e => {
                    e.waitUntil(W(e))
                })), t
            };

            function Y(e, t) {
                return function(e, t) {
                    if (void 0 !== self.document) throw N.create("only-available-in-sw");
                    return e.onBackgroundMessageHandler = t, () => {
                        e.onBackgroundMessageHandler = null
                    }
                }(e = Object(d.j)(e), t)
            }
            Object(f._registerComponent)(new r.a("messaging-sw", G, "PUBLIC"));
            class z {
                constructor(e, t) {
                    this.app = e, this._delegate = t, this.app = e, this._delegate = t
                }
                async getToken(e) {
                    return Object(c.c)(this._delegate, e)
                }
                async deleteToken() {
                    return Object(c.a)(this._delegate)
                }
                onMessage(e) {
                    return Object(c.d)(this._delegate, e)
                }
                onBackgroundMessage(e) {
                    return Y(this._delegate, e)
                }
            }
            const J = e => self && "ServiceWorkerGlobalScope" in self ? new z(e.getProvider("app-compat").getImmediate(), e.getProvider("messaging-sw").getImmediate()) : new z(e.getProvider("app-compat").getImmediate(), e.getProvider("messaging").getImmediate()),
                Q = {
                    isSupported: function() {
                        return self && "ServiceWorkerGlobalScope" in self ? Object(d.l)() && "PushManager" in self && "Notification" in self && ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification") && PushSubscription.prototype.hasOwnProperty("getKey") : "undefined" != typeof window && Object(d.l)() && Object(d.d)() && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && "fetch" in window && ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification") && PushSubscription.prototype.hasOwnProperty("getKey")
                    }
                };
            o.a.INTERNAL.registerComponent(new r.a("messaging-compat", J, "PUBLIC").setServiceProps(Q)), o.a.registerVersion("@firebase/messaging-compat", "0.1.16")
        }
    }
]);