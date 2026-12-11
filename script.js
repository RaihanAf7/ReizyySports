/**
 * ============================================================================
 * REIZYYSPORT — PRO SPORTS RETAIL & POS SYSTEM
 * File: script.js
 * Fitur:
 * 1. Mode Tamu (tanpa login) vs Mode Admin (login & register khusus admin)
 * 2. Katalog Produk & Pencarian Real-Time (jQuery + DOM)
 * 3. Pemilihan Varian Ukuran/Tipe & Keranjang Belanja Dinamis
 * 4. Pembayaran Multi-Metode (Tunai hitung kembalian otomatis & QRIS Digital)
 * 5. Antrean Pesanan Pending, Riwayat Transaksi, Laporan Omzet & Export CSV
 * 6. Manajemen Produk (CRUD Admin) & Validasi Form Lengkap
 * 7. Firebase Authentication + Realtime Database (otomatis aktif jika
 *    FB_CONFIG di bawah sudah diisi; jika kosong, app berjalan lokal)
 *
 * Hak akses:
 *  - Tamu  : hanya memilih menu & mengirim pesanan ke antrean.
 *  - Admin : pembayaran, riwayat, laporan, kelola produk & pengaturan toko.
 * ============================================================================
 */

(function () {
    "use strict";

    /* ------------------------------------------------------------------------
       1. KONFIGURASI PENYIMPANAN (LOCALSTORAGE KEYS) & DATA AWAL (OBJECTS/ARRAY)
       ------------------------------------------------------------------------ */
    const STORAGE_KEYS = {
        PRODUCTS: "reizyysport_products_v2",
        ORDERS: "reizyysport_orders_v2",
        PENDING: "reizyysport_pending_v2",
        SETTINGS: "reizyysport_settings_v2",
        ADMINS: "reizyysport_admins_v2",
        SESSION: "reizyysport_admin_session_v2",
        THEME: "reizyysport_theme_v2"
    };

    // Gambar produk ada di folder pict/produk/<kategori>/ — ganti file dengan nama yang sama untuk memakai foto sendiri
    const DEFAULT_PRODUCTS = [
        {
            id: "PRD-01",
            name: "Jersey Reizyy Pro",
            category: "apparel",
            price: 150000,
            icon: "fa-shirt",
            image: "pict/produk/apparel/jersey.png",
            desc: "Bahan Dry-Fit breathable anti-gerah",
            variants: [
                { label: "Ukuran S / M (Reguler)", price: 150000 },
                { label: "Ukuran L / XL (Reguler)", price: 160000 },
                { label: "Custom Nama + Nomor Punggung", price: 195000 }
            ]
        },
        {
            id: "PRD-02",
            name: "Sepatu Lari Aero",
            category: "apparel",
            price: 450000,
            icon: "fa-shoe-prints",
            image: "pict/produk/apparel/sepatu-lari.png",
            desc: "Bantalan karbon ringan untuk lari jarak jauh",
            variants: [
                { label: "Size 39 - 40", price: 450000 },
                { label: "Size 41 - 42", price: 450000 },
                { label: "Size 43 - 44 (Pro Edition)", price: 485000 }
            ]
        },
        {
            id: "PRD-03",
            name: "Bola Futsal Match",
            category: "alat",
            price: 180000,
            icon: "fa-futbol",
            image: "pict/produk/alat/bola-futsal.png",
            desc: "Standar kompetisi FIFA Quality Pro"
        },
        {
            id: "PRD-04",
            name: "Raket Badminton Power X",
            category: "alat",
            price: 320000,
            icon: "fa-table-tennis-paddle-ball",
            image: "pict/produk/alat/raket-badminton.png",
            desc: "Frame full carbon 4U tarikan hingga 30 lbs"
        },
        {
            id: "PRD-05",
            name: "Dumbbell Set 10 Kg",
            category: "alat",
            price: 275000,
            icon: "fa-dumbbell",
            image: "pict/produk/alat/dumbbell.png",
            desc: "Lapisan neoprene anti-slip untuk home gym"
        },
        {
            id: "PRD-06",
            name: "Botol Minum Sport 1L",
            category: "aksesoris",
            price: 65000,
            icon: "fa-bottle-water",
            image: "pict/produk/aksesoris/botol-minum.png",
            desc: "BPA-Free dengan penanda takaran hidrasi"
        },
        {
            id: "PRD-07",
            name: "Kaos Kaki Sport Grip",
            category: "aksesoris",
            price: 35000,
            icon: "fa-socks",
            image: "pict/produk/aksesoris/kaos-kaki.png",
            desc: "Bantalan tumit tebal dengan karet anti-selip"
        },
        {
            id: "PRD-08",
            name: "Tas Gym Duffel Pro",
            category: "aksesoris",
            price: 195000,
            icon: "fa-bag-shopping",
            image: "pict/produk/aksesoris/tas-gym.png",
            desc: "Kompartemen khusus sepatu & anti air"
        },
        {
            id: "PRD-09",
            name: "Sepatu Futsal Indoor",
            category: "apparel",
            price: 385000,
            icon: "fa-shoe-prints",
            image: "pict/produk/apparel/sepatu-futsal.png",
            desc: "Sol karet gum non-marking, cengkeram lantai interlock",
            variants: [
                { label: "Size 38 - 39", price: 385000 },
                { label: "Size 40 - 41", price: 385000 },
                { label: "Size 42 - 44", price: 395000 }
            ]
        },
        {
            id: "PRD-10",
            name: "Celana Training Jogger",
            category: "apparel",
            price: 135000,
            icon: "fa-person-running",
            image: "pict/produk/apparel/celana-training.png",
            desc: "Bahan stretch ringan dengan karet manset",
            variants: [
                { label: "Ukuran S / M", price: 135000 },
                { label: "Ukuran L / XL", price: 145000 }
            ]
        },
        {
            id: "PRD-11",
            name: "Bola Basket Size 7",
            category: "alat",
            price: 210000,
            icon: "fa-basketball",
            image: "pict/produk/alat/bola-basket.png",
            desc: "Kulit sintetis grip, indoor & outdoor"
        },
        {
            id: "PRD-12",
            name: "Bola Voli Indoor",
            category: "alat",
            price: 195000,
            icon: "fa-volleyball",
            image: "pict/produk/alat/bola-voli.png",
            desc: "Panel 18 bagian, lembut di tangan"
        },
        {
            id: "PRD-13",
            name: "Shuttlecock Bulu Angsa",
            category: "alat",
            price: 95000,
            icon: "fa-feather",
            image: "pict/produk/alat/shuttlecock.png",
            desc: "Isi 12 per slop, terbang stabil",
            variants: [
                { label: "Speed 76 (isi 12)", price: 95000 },
                { label: "Speed 77 (isi 12)", price: 95000 },
                { label: "Grade Turnamen (isi 12)", price: 135000 }
            ]
        },
        {
            id: "PRD-14",
            name: "Matras Yoga 8 mm",
            category: "alat",
            price: 165000,
            icon: "fa-person-praying",
            image: "pict/produk/alat/matras-yoga.png",
            desc: "Busa TPE anti-slip dua sisi + tali pengikat"
        },
        {
            id: "PRD-15",
            name: "Tali Skipping Speed",
            category: "alat",
            price: 55000,
            icon: "fa-person-running",
            image: "pict/produk/alat/tali-skipping.png",
            desc: "Kabel baja berlapis, bearing putar halus"
        },
        {
            id: "PRD-16",
            name: "Kacamata Renang Anti-Fog",
            category: "aksesoris",
            price: 85000,
            icon: "fa-water",
            image: "pict/produk/aksesoris/kacamata-renang.png",
            desc: "Lensa UV protection, strap silikon"
        },
        {
            id: "PRD-17",
            name: "Deker Kaki Shin Guard",
            category: "aksesoris",
            price: 60000,
            icon: "fa-shield-halved",
            image: "pict/produk/aksesoris/deker.png",
            desc: "Pelindung tulang kering untuk futsal & sepak bola",
            variants: [
                { label: "Ukuran S", price: 60000 },
                { label: "Ukuran M", price: 60000 },
                { label: "Ukuran L", price: 65000 }
            ]
        }
    ];

    const DEFAULT_SETTINGS = {
        storeName: "REIZYYSPORT",
        cashierName: "Admin Reizyy",
        address: "Jl. Raya Serang No. 21, Kota Serang, Banten",
        taxRate: 0,
        serviceRate: 0,
        roundTo: 0,
        phone: "",
        receiptFooter: "Terima kasih, sampai jumpa di lintasan!",
        receiptWidth: "80",
        receiptShowAddress: true,
        autoPrint: false,
        sfxOn: true,
        sfxVolume: 70,
        queueAlert: true,
        eventActive: false,
        eventName: "",
        eventDiscount: 0
    };

    const DEFAULT_ADMINS = [
        {
            name: "Admin Utama",
            email: "admin@reizyy.com",
            password: "admin123"
        }
    ];

    /* ------------------------------------------------------------------------
       1B. FIREBASE (AUTH + REALTIME DATABASE)
       Nonaktif otomatis bila FB_CONFIG belum diisi / SDK gagal dimuat.
       ------------------------------------------------------------------------ */
    // Isi dengan config dari Firebase Console → Project settings → Your apps → Web app.
    // Selama masih "ISI_...", aplikasi berjalan di mode lokal (localStorage).
    const FB_CONFIG = {
        apiKey: "AIzaSyCLbK-d527lJM_cStEJQe7F7wYB0ObPCFY",
        authDomain: "reizyysport.firebaseapp.com",
        databaseURL: "https://reizyysport-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "reizyysport",
        storageBucket: "reizyysport.firebasestorage.app",
        messagingSenderId: "1037368507855",
        appId: "1:1037368507855:web:a8de56cecd3492f358e6ba"
    };
    let fbReady = false;
    let fbAuth = null;
    let fbDb = null;
    let fbConnected = false;

    // Root data di Realtime Database. Harus sama dengan path di database.rules.json
    const DB_ROOT = "reizyysport";

    // Hanya email di daftar ini yang dianggap Admin (HARUS sama dengan email di Firebase Rules).
    // Akun dibuat manual di Firebase Console → Authentication → Add user.
    const ADMIN_EMAILS = ["raihanakhdan75@gmail.com"];
    // Tujuan email formulir Bantuan & Kontak (layanan gratis FormSubmit.co).
    // Kiriman pertama memicu email aktivasi ke alamat ini — klik "Activate Form" sekali.
    // Setelah aktif, ganti alamat email di bawah dengan kode acak dari email aktivasi
    // supaya alamat Gmail tidak terlihat di kode sumber.
    const CONTACT_EMAIL_ENDPOINT = "https://formsubmit.co/ajax/raihanakhdan75@gmail.com";
    const isAdminEmail = function (email) {
        return ADMIN_EMAILS.indexOf(String(email || "").trim().toLowerCase()) !== -1;
    };

    // ID acak per perangkat: "folder pribadi" pesanan tamu di Firebase
    const DEVICE_ID_KEY = "reizyysport_device_id";
    function getDeviceId() {
        let id = null;
        try { id = localStorage.getItem(DEVICE_ID_KEY); } catch (e) {}
        if (!id || !/^dev-[a-f0-9]{32}$/.test(id)) {
            const bytes = new Uint8Array(16);
            (window.crypto || window.msCrypto).getRandomValues(bytes);
            id = "dev-" + Array.from(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
            try { localStorage.setItem(DEVICE_ID_KEY, id); } catch (e) {}
        }
        return id;
    }

    (function bootFirebase() {
        const configured = FB_CONFIG.apiKey && FB_CONFIG.databaseURL &&
            String(FB_CONFIG.apiKey).indexOf("ISI_") !== 0 &&
            String(FB_CONFIG.databaseURL).indexOf("ISI_") === -1;
        if (typeof firebase === "undefined" || !configured) return;
        try {
            if (!firebase.apps.length) firebase.initializeApp(FB_CONFIG);
            fbAuth = firebase.auth();
            fbDb = firebase.database();
            fbReady = true;
        } catch (err) {
            console.warn("Firebase gagal diinisialisasi, memakai mode lokal:", err);
        }
    })();

    DEFAULT_PRODUCTS.forEach(function (p, i) { p.sort = DEFAULT_PRODUCTS.length - i; });

    // Versi katalog bawaan. Naikkan angka ini setiap kali menambah produk ke DEFAULT_PRODUCTS,
    // supaya produk baru otomatis ditambahkan SEKALI ke katalog yang sudah tersimpan
    // (localStorage / Firebase) tanpa harus menekan Reset katalog.
    const CATALOG_VERSION = 2;
    const CATALOG_VERSION_KEY = "reizyysport_catalog_version";
    function withNewDefaults(list) {
        const have = {};
        list.forEach(function (p) { have[p.id] = true; });
        const added = cloneData(DEFAULT_PRODUCTS).filter(function (d) { return !have[d.id]; });
        return { list: list.concat(added), added: added };
    }

    /* ------------------------------------------------------------------------
       2. STATE APLIKASI
       ------------------------------------------------------------------------ */
    let state = {
        products: (function () {
            let list = cleanProducts(loadStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS));
            if (!list.length) return cloneData(DEFAULT_PRODUCTS);
            if (Number(loadStorage(CATALOG_VERSION_KEY, 1)) < CATALOG_VERSION) {
                list = withNewDefaults(list).list;
                saveStorage(STORAGE_KEYS.PRODUCTS, list);
                saveStorage(CATALOG_VERSION_KEY, CATALOG_VERSION);
            }
            return list;
        })(),
        orders: cleanOrders(loadStorage(STORAGE_KEYS.ORDERS, [])),
        // Dengan Firebase aktif, pengunjung awal = tamu: hanya antrean perangkat ini
        pendingOrders: cleanPending(loadStorage(STORAGE_KEYS.PENDING, [])).filter(function (o) {
            return !fbReady || o.deviceId === getDeviceId();
        }),
        settings: Object.assign({}, DEFAULT_SETTINGS, loadStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)),
        admins: loadStorage(STORAGE_KEYS.ADMINS, DEFAULT_ADMINS),
        adminSession: fbReady ? null : loadStorage(STORAGE_KEYS.SESSION, null),
        cart: [],
        activeCategory: "all",
        searchQuery: "",
        orderType: "Umum",
        selectedVariantProduct: null
    };

    /* ------------------------------------------------------------------------
       3. FUNGSI HELPER STORAGE, FORMAT RUPIAH & NOTIFIKASI TOAST
       ------------------------------------------------------------------------ */
    function loadStorage(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
        } catch (err) {
            return JSON.parse(JSON.stringify(fallback));
        }
    }

    function saveStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            console.warn("Gagal menyimpan ke localStorage:", err);
        }
    }

    function formatRupiah(angka) {
        const nilai = Number(angka) || 0;
        return "Rp " + nilai.toLocaleString("id-ID");
    }

    function formatDateTime(dateObj) {
        const d = dateObj || new Date();
        return d.toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function cloneData(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    /* Pembersih data: data dari localStorage / Realtime Database bisa rusak,
       kosong, atau berformat lama. Entri yang tidak valid dibuang agar tampilan
       (katalog, antrean, riwayat) tidak pernah crash. */
    function toArray(v) {
        if (Array.isArray(v)) return v;
        if (v && typeof v === "object") return Object.keys(v).map(function (k) { return v[k]; });
        return [];
    }

    function cleanItems(items) {
        return toArray(items).filter(function (it) {
            return it && typeof it === "object" && typeof it.name === "string" &&
                isFinite(Number(it.price)) && isFinite(Number(it.qty));
        }).map(function (it) {
            return {
                cartKey: String(it.cartKey || it.id || it.name),
                id: String(it.id || ""),
                name: it.name,
                category: it.category || "umum",
                price: Number(it.price),
                qty: Number(it.qty)
            };
        });
    }

    function cleanProducts(list) {
        return toArray(list).filter(function (p) {
            return p && typeof p === "object" && typeof p.id === "string" && p.id &&
                typeof p.name === "string" && p.name && isFinite(Number(p.price));
        }).map(function (p) {
            const out = Object.assign({}, p, { price: Number(p.price), category: p.category || "aksesoris" });
            const variants = toArray(p.variants).filter(function (v) {
                return v && typeof v.label === "string" && isFinite(Number(v.price));
            }).map(function (v) { return { label: v.label, price: Number(v.price) }; });
            if (variants.length) out.variants = variants; else delete out.variants;
            if (!out.image) {
                const def = DEFAULT_PRODUCTS.find(function (d) { return d.id === out.id && d.name === out.name; });
                if (def && def.image) out.image = def.image;
            }
            return out;
        });
    }

    function cleanPending(list) {
        return toArray(list).filter(function (o) {
            return o && typeof o === "object" && typeof o.id === "string" && /^ANT-/.test(o.id) &&
                typeof o.customer === "string";
        }).map(function (o) {
            const items = cleanItems(o.items);
            let sub = 0;
            items.forEach(function (it) { sub += it.price * it.qty; });
            const t = o.totals && typeof o.totals === "object" ? o.totals : {};
            const tax = isFinite(Number(t.taxAmount)) ? Number(t.taxAmount) : 0;
            return Object.assign({}, o, {
                items: items,
                orderType: o.orderType || "Umum",
                time: o.time || "",
                createdAt: Number(o.createdAt) || 0,
                totals: {
                    subtotal: sub,
                    taxPercent: Number(t.taxPercent) || 0,
                    taxAmount: tax,
                    discountAmount: Number(t.discountAmount) || 0,
                    serviceAmount: Number(t.serviceAmount) || 0,
                    roundingAmount: Number(t.roundingAmount) || 0,
                    grandTotal: isFinite(Number(t.grandTotal)) ? Number(t.grandTotal) : sub + tax,
                    totalQty: items.reduce(function (n, it) { return n + it.qty; }, 0)
                }
            });
        }).filter(function (o) { return o.items.length > 0; });
    }

    function cleanOrders(list) {
        return toArray(list).filter(function (o) {
            return o && typeof o === "object" && typeof o.id === "string" && isFinite(Number(o.grandTotal));
        }).map(function (o) {
            return Object.assign({}, o, {
                customer: String(o.customer || "-"),
                orderType: o.orderType || "Umum",
                method: o.method || "Cash",
                time: o.time || "",
                cashier: o.cashier || "-",
                items: cleanItems(o.items),
                grandTotal: Number(o.grandTotal),
                subtotal: Number(o.subtotal) || Number(o.grandTotal),
                tax: Number(o.tax) || 0,
                paid: Number(o.paid) || Number(o.grandTotal),
                change: Number(o.change) || 0
            });
        });
    }

    function dbError(err, path) {
        console.warn("Realtime Database:", path || "", err);
        const denied = err && (err.code === "PERMISSION_DENIED" || /permission_denied/i.test(String(err.message || "")));
        showIslandToast(
            denied ? "Database menolak akses" + (path ? " ke /" + DB_ROOT + "/" + path : "") + ". Publish ulang Rules di Firebase Console."
                   : "Gagal menyinkronkan data ke database.",
            "error"
        );
    }

    function dbSet(path, value, onFail) {
        if (!fbReady) return;
        fbDb.ref(DB_ROOT + "/" + path).set(cloneData(value)).catch(function (err) {
            dbError(err, path);
            if (onFail) onFail(err);
        });
    }

    function dbRemove(path) {
        if (!fbReady) return;
        fbDb.ref(DB_ROOT + "/" + path).remove().catch(function (err) { dbError(err, path); });
    }

    function mapToList(obj) {
        if (!obj) return [];
        return Object.keys(obj).map(function (k) { return obj[k]; }).filter(Boolean);
    }

    function byNewest(a, b) {
        return (b.createdAt || 0) - (a.createdAt || 0);
    }

    /* ------------------------------------------------------------------------
       SFX: efek suara disintesis (WebAudio), tanpa file audio
       ------------------------------------------------------------------------ */
    const Sfx = (function () {
        let ctx = null, master = null, lastName = "", lastAt = 0;
        function ensure() {
            if (ctx) return ctx;
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            try { ctx = new AC(); master = ctx.createGain(); master.connect(ctx.destination); } catch (e) { ctx = null; }
            return ctx;
        }
        function tone(f, at, dur, type, vol, slide) {
            const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
            o.type = type || "sine";
            o.frequency.setValueAtTime(f, t);
            if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g); g.connect(master);
            o.start(t); o.stop(t + dur + 0.03);
        }
        const P = {
            click: function () { tone(720, 0, 0.05, "triangle", 0.16); },
            nav: function () { tone(520, 0, 0.07, "sine", 0.2, 760); tone(780, 0.06, 0.09, "sine", 0.16); },
            toggle: function () { tone(440, 0, 0.06, "square", 0.08); tone(660, 0.05, 0.08, "square", 0.08); },
            add: function () { tone(660, 0, 0.08, "triangle", 0.22); tone(990, 0.07, 0.12, "triangle", 0.22); },
            remove: function () { tone(520, 0, 0.1, "triangle", 0.2, 260); },
            open: function () { tone(300, 0, 0.16, "sine", 0.2, 720); },
            close: function () { tone(620, 0, 0.14, "sine", 0.16, 280); },
            success: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.08, 0.16, "triangle", 0.22); }); },
            pay: function () { tone(988, 0, 0.09, "square", 0.12); tone(1319, 0.09, 0.32, "square", 0.12); tone(1976, 0.2, 0.3, "sine", 0.12); },
            queue: function () { tone(784, 0, 0.1, "sine", 0.22); tone(1175, 0.1, 0.16, "sine", 0.22); },
            bell: function () { tone(880, 0, 0.5, "sine", 0.22); tone(1320, 0, 0.5, "sine", 0.1); tone(660, 0.28, 0.6, "sine", 0.2); },
            notify: function () { tone(740, 0, 0.1, "sine", 0.2); tone(932, 0.11, 0.18, "sine", 0.2); },
            warn: function () { tone(330, 0, 0.12, "sawtooth", 0.1); tone(330, 0.16, 0.12, "sawtooth", 0.1); },
            error: function () { tone(220, 0, 0.22, "sawtooth", 0.14, 140); tone(165, 0.12, 0.26, "sawtooth", 0.12, 110); }
        };
        return {
            play: function (name) {
                if (!name || !P[name] || !state.settings.sfxOn) return;
                const now = Date.now();
                if (name === lastName && now - lastAt < 45) return;
                lastName = name; lastAt = now;
                const c = ensure();
                if (!c) return;
                if (c.state === "suspended") c.resume();
                master.gain.value = Math.max(0, Math.min(100, Number(state.settings.sfxVolume))) / 100;
                try { P[name](); } catch (e) {}
            }
        };
    })();

    let toastTimer = null;
    function showIslandToast(message, type, silent) {
        const toastEl = document.getElementById("islandToast");
        const msgEl = document.getElementById("toastMessage");
        const iconEl = document.getElementById("toastIcon");
        if (!toastEl || !msgEl) return;

        const kind = type === "error" || type === "warning" || type === "info" ? type : "success";
        if (!silent && kind !== "success") Sfx.play(kind === "error" ? "error" : kind === "warning" ? "warn" : "notify");
        const icons = {
            success: "fa-circle-check",
            error: "fa-circle-exclamation",
            warning: "fa-triangle-exclamation",
            info: "fa-circle-info"
        };

        msgEl.textContent = message;
        toastEl.dataset.type = kind;
        if (iconEl) iconEl.className = "fa-solid " + icons[kind];

        // restart animasi: pulau menyusut dulu, lalu mekar lagi
        toastEl.classList.remove("show");
        void toastEl.offsetWidth;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove("show");
        }, 3000);
    }

    /* ------------------------------------------------------------------------
       4. PENGELOLAAN TEMA & JAM REAL-TIME
       ------------------------------------------------------------------------ */
    function initTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
        const icon = document.getElementById("themeToggleIcon");

        if (savedTheme === "light") {
            document.body.classList.add("light-glass");
            if (icon) icon.className = "fa-solid fa-moon";
        } else {
            document.body.classList.remove("light-glass");
            if (icon) icon.className = "fa-solid fa-sun";
        }

        const btnTheme = document.getElementById("btnThemeToggle");
        if (btnTheme) {
            btnTheme.addEventListener("click", function () {
                const isLight = document.body.classList.toggle("light-glass");
                localStorage.setItem(STORAGE_KEYS.THEME, isLight ? "light" : "dark");
                if (icon) {
                    icon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
                }
                Sfx.play("toggle");
                showIslandToast(isLight ? "Mode terang aktif" : "Mode gelap aktif");
            });
        }
    }

    function startLiveClock() {
        const dateEl = document.getElementById("dateDisplay");
        if (!dateEl) return;

        // Formatter dibuat sekali saja (bukan tiap detik), jam tidak diperbarui saat tab tersembunyi
        const clockFmt = new Intl.DateTimeFormat("id-ID", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
        function updateClock() {
            if (document.hidden && dateEl.textContent !== "--") return;
            const text = clockFmt.format(new Date()) + " WIB";
            if (dateEl.textContent !== text) dateEl.textContent = text;
        }
        updateClock();
        setInterval(updateClock, 1000);
    }

    /* ------------------------------------------------------------------------
       5. SISTEM HAK AKSES: MODE TAMU (TANPA LOGIN) VS MODE ADMIN
       ------------------------------------------------------------------------ */
    function isAdminLoggedIn() {
        return Boolean(state.adminSession && state.adminSession.email);
    }

    function updateDbStatusUI() {
        const text = document.getElementById("dbStatusText");
        const dot = document.getElementById("dbDot");
        let msg, online;
        if (!fbReady) {
            msg = "Mode lokal — data hanya tersimpan di browser ini. Isi FB_CONFIG di script.js untuk mengaktifkan Realtime Database.";
            online = false;
        } else if (!fbConnected) {
            msg = "Menghubungkan ke Firebase Realtime Database…";
            online = false;
        } else {
            msg = "Terhubung ke Firebase Realtime Database — data tersinkron realtime di semua perangkat.";
            online = true;
        }
        if (text) text.textContent = msg;
        if (dot) dot.classList.toggle("is-off", !online);
    }

    function applyAccessRoleUI() {
        const isAdmin = isAdminLoggedIn();
        const roleBadge = document.getElementById("roleBadge");
        const roleLabel = document.getElementById("roleLabel");
        const subStatus = document.getElementById("islandSubStatus");
        const btnLogin = document.getElementById("btnGoAdminLogin");
        const btnLogout = document.getElementById("btnAdminLogout");
        const btnHold = document.getElementById("btnHoldOrder");
        const adminOnlyElements = document.querySelectorAll(".admin-only");
        const dbNote = !fbReady ? " • Lokal" : (fbConnected ? " • Realtime" : " • Menghubungkan");

        document.body.dataset.role = isAdmin ? "admin" : "guest";

        if (isAdmin) {
            if (roleBadge) roleBadge.classList.add("is-admin");
            if (roleLabel) roleLabel.textContent = "Admin: " + state.adminSession.name;
            if (subStatus) subStatus.textContent = "Mode Admin • Akses penuh" + dbNote;
            if (btnLogin) btnLogin.hidden = true;
            if (btnLogout) btnLogout.hidden = false;
            if (btnHold) btnHold.innerHTML = '<i class="fa-solid fa-pause"></i> Antrekan';
        } else {
            if (roleBadge) roleBadge.classList.remove("is-admin");
            if (roleLabel) roleLabel.textContent = "Tamu";
            if (subStatus) subStatus.textContent = "Mode Tamu • Pilih menu & antrean" + dbNote;
            if (btnLogin) btnLogin.hidden = false;
            if (btnLogout) btnLogout.hidden = true;
            if (btnHold) btnHold.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim ke Antrean';
        }

        adminOnlyElements.forEach(function (el) {
            el.hidden = !isAdmin;
        });

        // Tamu yang sedang berada di halaman admin dikembalikan ke katalog
        if (!isAdmin) {
            const activePage = document.querySelector(".page-content.active");
            if (activePage && ["history-page", "report-page", "settings-page"].indexOf(activePage.id) !== -1) {
                switchPage("menu-page");
            }
        }

        updateDbStatusUI();
        renderPendingOrders();
        renderCatalog();
    }

    function bindLogoutButton() {
        const btnLogout = document.getElementById("btnAdminLogout");
        if (!btnLogout) return;
        btnLogout.addEventListener("click", function () {
            function finish() {
                state.adminSession = null;
                localStorage.removeItem(STORAGE_KEYS.SESSION);
                showIslandToast("Anda keluar dari Mode Admin. Kembali ke Mode Tamu.");
                setTimeout(function () { window.location.reload(); }, 700);
            }
            if (fbReady) fbAuth.signOut().then(finish, finish);
            else finish();
        });
    }

    /* ------------------------------------------------------------------------
       6. LOGIKA HALAMAN LOGIN & REGISTER KHUSUS ADMIN (modal di index.html)
       ------------------------------------------------------------------------ */
    function initAdminAuthPage() {
        const loginForm = document.getElementById("adminLoginForm");
        if (!loginForm) return;

        function openAuth() {
            clearAuthErrors();
            const box = document.getElementById("authFeedback");
            if (box) box.hidden = true;
            openModal("authModal");
        }

        const btnOpenAuth = document.getElementById("btnGoAdminLogin");
        if (btnOpenAuth) btnOpenAuth.addEventListener("click", openAuth);

        // Tautan lama ke login.html / register.html membuka modal login
        document.addEventListener("click", function (e) {
            const a = e.target.closest && e.target.closest('a[href*="login.html"], a[href*="register.html"]');
            if (!a) return;
            e.preventDefault();
            openAuth();
        });

        const authOverlay = document.getElementById("authModal");
        if (authOverlay) {
            authOverlay.addEventListener("click", function (e) { if (e.target === authOverlay) closeModal("authModal"); });
        }
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") document.querySelectorAll(".modal-overlay.active").forEach(function (m) { m.classList.remove("active"); });
        });

        // Lihat / sembunyikan kata sandi
        $(".eye-toggle").on("click", function () {
            const inputEl = document.getElementById($(this).data("input"));
            const iconEl = this.querySelector("i");
            if (!inputEl) return;
            const hide = inputEl.type === "password";
            inputEl.type = hide ? "text" : "password";
            iconEl.className = hide ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
        });

        if (window.location.hash === "#masuk" || window.location.hash === "#daftar") openAuth();

        // Akun demo hanya untuk mode lokal (tanpa Firebase)
        if (fbReady) {
            const demoBox = document.getElementById("demoCredBox");
            if (demoBox) demoBox.hidden = true;
        }

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            clearAuthErrors();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            let valid = true;

            if (!email || !isValidEmail(email)) {
                setFieldError("errLoginEmail", "Masukkan format email admin yang valid.");
                valid = false;
            }
            if (!password || password.length < 6) {
                setFieldError("errLoginPass", "Kata sandi minimal 6 karakter.");
                valid = false;
            }
            if (!valid) return;

            if (fbReady) {
                setFormBusy(loginForm, true);
                firebaseAdminLogin(email, password).then(function () {
                    // Sesi admin diset oleh onAuthStateChanged
                    loginForm.reset();
                    document.getElementById("authFeedback").hidden = true;
                    closeModal("authModal");
                    Sfx.play("success"); showIslandToast("Login berhasil. Mode Admin aktif.");
                }).catch(function (err) {
                    showAuthFeedback(authErrorMessage(err), "error");
                }).then(function () { setFormBusy(loginForm, false); });
                return;
            }

            const matched = state.admins.find(function (adm) {
                return adm.email.toLowerCase() === email && adm.password === password;
            });
            if (!matched) {
                showAuthFeedback("Email atau kata sandi admin salah. Periksa kembali.", "error");
                return;
            }
            state.adminSession = { name: matched.name, email: matched.email, loginAt: new Date().toISOString() };
            saveStorage(STORAGE_KEYS.SESSION, state.adminSession);
            loginForm.reset();
            closeModal("authModal");
            applyAccessRoleUI();
            Sfx.play("success"); showIslandToast("Login berhasil. Mode Admin aktif.");
        });
    }

    function setFormBusy(form, busy) {
        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = busy;
    }

    function authErrorMessage(err) {
        const code = err && err.code;
        const map = {
            "auth/invalid-credential": "Email atau kata sandi salah.",
            "auth/wrong-password": "Email atau kata sandi salah.",
            "auth/user-not-found": "Email atau kata sandi salah.",
            "auth/invalid-email": "Format email tidak valid.",
            "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk.",
            "auth/weak-password": "Kata sandi terlalu lemah (minimal 6 karakter).",
            "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
            "auth/invalid-api-key": "API key Firebase salah. Salin ulang apiKey dari Project settings ke FB_CONFIG.",
            "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "API key Firebase salah. Salin ulang apiKey dari Project settings ke FB_CONFIG.",
            "auth/user-disabled": "Akun ini dinonaktifkan di Firebase.",
            "auth/network-request-failed": "Tidak ada koneksi internet.",
            "auth/operation-not-allowed": "Login Email/Password belum diaktifkan di Firebase Console (Authentication → Sign-in method).",
            "app/not-admin": "Akun " + ((err && err.email) || "ini") + " belum terdaftar sebagai admin. Tambahkan emailnya ke ADMIN_EMAILS di script.js dan ke Rules."
        };
        if (map[code]) return map[code];
        if (code === "PERMISSION_DENIED") return "Database menolak akses. Periksa Rules di Firebase Console.";
        return "Terjadi kesalahan (" + (code || "tanpa kode") + "): " + (err && err.message ? err.message : "coba lagi.");
    }

    // Masuk lewat Firebase Auth; hanya email di ADMIN_EMAILS yang diterima
    function firebaseAdminLogin(email, password) {
        return fbAuth.signInWithEmailAndPassword(email, password).then(function (cred) {
            if (!isAdminEmail(cred.user.email)) {
                return fbAuth.signOut().then(function () { throw { code: "app/not-admin", email: cred.user.email }; });
            }
            return cred.user.email;
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setFieldError(id, msg) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = msg;
            el.hidden = false;
        }
    }

    function clearAuthErrors() {
        document.querySelectorAll(".error-hint").forEach(function (el) {
            el.textContent = "";
            el.hidden = true;
        });
    }

    function showAuthFeedback(msg, type) {
        const box = document.getElementById("authFeedback");
        if (!box) return;
        box.textContent = msg;
        box.className = "auth-feedback " + type;
        box.hidden = false;
    }

    /* ------------------------------------------------------------------------
       7. KATALOG PRODUK, FILTER KATEGORI & PENCARIAN REAL-TIME (JQUERY + DOM)
       ------------------------------------------------------------------------ */
    function animateCount(el, to) {
        if (!el) return;
        if (Number(el.dataset.count) === to) { el.textContent = to; return; }
        $({ v: Number(el.dataset.count) || 0 }).animate({ v: to }, {
            duration: 600,
            step: function (n) { el.textContent = Math.round(n); },
            complete: function () { el.textContent = to; el.dataset.count = to; }
        });
    }

    function updateHeroStats() {
        animateCount(document.getElementById("heroProductCount"), state.products.length);
        animateCount(document.getElementById("heroQueueCount"), state.pendingOrders.length);
    }

    function renderCatalog() {
        const grid = document.getElementById("menuGrid");
        if (!grid) return;
        updateHeroStats();
        const sig = state.activeCategory + "|" + state.searchQuery + "|" + (isAdminLoggedIn() ? 1 : 0) + "|" + JSON.stringify(state.products, function (k, v) {
            // Gambar base64 bisa ratusan KB: cukup panjang + ujungnya untuk tanda tangan render
            return typeof v === "string" && v.length > 120 ? v.length + ":" + v.slice(-24) : v;
        });
        if (grid.dataset.sig === sig) return;
        grid.dataset.sig = sig;

        const keyword = state.searchQuery.toLowerCase();
        const filtered = state.products.filter(function (prod) {
            const matchCat = state.activeCategory === "all" || prod.category === state.activeCategory;
            const matchText = prod.name.toLowerCase().includes(keyword) ||
                (prod.desc && prod.desc.toLowerCase().includes(keyword));
            return matchCat && matchText;
        });

        if (filtered.length === 0) {
            grid.innerHTML =
                '<div class="glass-panel" style="grid-column:1/-1;text-align:center;padding:32px;">' +
                '<i class="fa-solid fa-box-open" style="font-size:2rem;color:var(--accent-cyan);margin-bottom:8px;"></i>' +
                '<h3>Produk tidak ditemukan</h3>' +
                '<p style="font-size:0.82rem;color:var(--text-secondary);">Coba kata kunci lain atau pilih kategori Semua.</p>' +
                '</div>';
            return;
        }

        let html = "";
        for (let i = 0; i < filtered.length; i++) {
            const item = filtered[i];
            const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
            const priceText = hasVariants ? "Mulai " + formatRupiah(item.price) : formatRupiah(item.price);

            html +=
                '<article class="product-island-card" data-id="' + item.id + '">' +
                    '<div class="product-island-top">' +
                        '<span class="prod-cat-pill">' + escapeHtml(item.category) + '</span>' +
                        (hasVariants ? '<span class="prod-variant-tag">Pilih Varian</span>' : '') +
                        (isAdminLoggedIn() ? '<button type="button" class="card-admin-btn" data-edit="' + item.id + '" aria-label="Edit produk"><i class="fa-solid fa-pen"></i></button>' : '') +
                    '</div>' +
                    '<div class="prod-visual-orb">' +
                        (item.image
                            ? '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" decoding="async" onerror="this.remove()">' +
                              '<span class="img-fallback mono">' + escapeHtml(monogram(item.name)) + '</span>'
                            : '<span class="img-fallback mono">' + escapeHtml(monogram(item.name)) + '</span>') +
                    '</div>' +
                    '<div class="prod-body">' +
                        '<h3>' + escapeHtml(item.name) + '</h3>' +
                        '<p>' + escapeHtml(item.desc || "Perlengkapan olahraga berkualitas") + '</p>' +
                    '</div>' +
                    '<div class="prod-footer-pill">' +
                        '<strong>' + priceText + '</strong>' +
                        '<span class="prod-add-circle"><i class="fa-solid fa-plus"></i></span>' +
                    '</div>' +
                '</article>';
        }

        if (isAdminLoggedIn()) {
            html += '<button type="button" class="add-product-tile" id="tileAddProduct"><i class="fa-solid fa-plus"></i><strong>Tambah produk</strong><small>Gambar, harga, dan varian</small></button>';
        }
        grid.innerHTML = html;

    }

    function handleProductClick(prodId) {
        const product = state.products.find(function (p) { return p.id === prodId; });
        if (!product) return;

        if (Array.isArray(product.variants) && product.variants.length > 0) {
            state.selectedVariantProduct = product;
            const titleEl = document.getElementById("variantModalTitle");
            const selectEl = document.getElementById("variantSelect");
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-tags"></i> ' + escapeHtml(product.name);
            if (selectEl) {
                selectEl.innerHTML = product.variants.map(function (v, idx) {
                    return '<option value="' + idx + '">' + escapeHtml(v.label) + " — " + formatRupiah(v.price) + "</option>";
                }).join("");
            }
            openModal("variantModal");
        } else {
            addToCart({
                cartKey: product.id,
                id: product.id,
                name: product.name,
                category: product.category,
                price: product.price,
                qty: 1
            });
        }
    }

    /* ------------------------------------------------------------------------
       8. KERANJANG BELANJA & PERHITUNGAN TRANSAKSI
       ------------------------------------------------------------------------ */
    function addToCart(itemObj) {
        const existing = state.cart.find(function (c) { return c.cartKey === itemObj.cartKey; });
        if (existing) {
            existing.qty += 1;
        } else {
            state.cart.push(itemObj);
        }
        renderCart();
        Sfx.play("add");
        showIslandToast(itemObj.name + " ditambahkan ke keranjang");
    }

    function updateCartQty(cartKey, delta) {
        const index = state.cart.findIndex(function (c) { return c.cartKey === cartKey; });
        if (index === -1) return;

        state.cart[index].qty += delta;
        Sfx.play(delta > 0 ? "add" : "remove");
        if (state.cart[index].qty <= 0) {
            state.cart.splice(index, 1);
        }
        renderCart();
    }

    function calculateTotals() {
        let subtotal = 0, totalQty = 0;
        state.cart.forEach(function (item) { subtotal += item.price * item.qty; totalQty += item.qty; });

        const s = state.settings;
        const eventOn = !!s.eventActive && Number(s.eventDiscount) > 0;
        const discountAmount = eventOn ? Math.round(subtotal * Number(s.eventDiscount) / 100) : 0;
        const base = subtotal - discountAmount;
        const taxPercent = Number(s.taxRate) || 0;
        const servicePercent = Number(s.serviceRate) || 0;
        const taxAmount = Math.round(base * (taxPercent / 100));
        const serviceAmount = Math.round(base * (servicePercent / 100));
        let grandTotal = base + taxAmount + serviceAmount;
        const step = Number(s.roundTo) || 0;
        let roundingAmount = 0;
        if (step > 0 && grandTotal > 0) {
            roundingAmount = Math.ceil(grandTotal / step) * step - grandTotal;
            grandTotal += roundingAmount;
        }
        return {
            subtotal: subtotal, taxPercent: taxPercent, taxAmount: taxAmount, grandTotal: grandTotal, totalQty: totalQty,
            discountAmount: discountAmount, serviceAmount: serviceAmount, servicePercent: servicePercent, roundingAmount: roundingAmount,
            eventName: eventOn ? (s.eventName || "Event") : "", eventDiscount: eventOn ? Number(s.eventDiscount) : 0
        };
    }

    function renderCart() {
        const container = document.getElementById("cartItems");
        if (!container) return;

        const totals = calculateTotals();
        const mobileCount = document.getElementById("mobileCartCount");
        if (mobileCount) mobileCount.textContent = totals.totalQty;

        if (state.cart.length === 0) {
            container.innerHTML =
                '<div class="empty-cart-state">' +
                    '<i class="fa-solid fa-basket-shopping"></i>' +
                    '<p>Belum ada produk dipilih</p>' +
                    '<small>Klik kartu produk untuk menambahkan</small>' +
                '</div>';
        } else {
            container.innerHTML = state.cart.map(function (item) {
                return (
                    '<div class="cart-item-capsule">' +
                        '<div>' +
                            '<h4>' + escapeHtml(item.name) + '</h4>' +
                            '<small>' + formatRupiah(item.price * item.qty) + '</small>' +
                        '</div>' +
                        '<div class="qty-pill-controls">' +
                            '<button type="button" class="btn-qty" data-key="' + item.cartKey + '" data-delta="-1">-</button>' +
                            '<span>' + item.qty + '</span>' +
                            '<button type="button" class="btn-qty" data-key="' + item.cartKey + '" data-delta="1">+</button>' +
                        '</div>' +
                    '</div>'
                );
            }).join("");

            container.querySelectorAll(".btn-qty").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    updateCartQty(this.dataset.key, Number(this.dataset.delta));
                });
            });
        }

        document.getElementById("subtotal").textContent = formatRupiah(totals.subtotal);
        document.getElementById("taxLabel").textContent = "Pajak (" + totals.taxPercent + "%)";
        document.getElementById("tax").textContent = formatRupiah(totals.taxAmount);
        const gt = document.getElementById("grandTotal");
        const gtText = formatRupiah(totals.grandTotal);
        if (gt.textContent !== gtText) { gt.textContent = gtText; gt.classList.remove("bump"); void gt.offsetWidth; gt.classList.add("bump"); }
        setRow("rowDiscount", totals.discountAmount > 0, "Diskon " + totals.eventName + " (" + totals.eventDiscount + "%)", "-" + formatRupiah(totals.discountAmount));
        setRow("rowService", totals.serviceAmount > 0, "Layanan (" + totals.servicePercent + "%)", formatRupiah(totals.serviceAmount));
        setRow("rowRounding", totals.roundingAmount > 0, "Pembulatan", formatRupiah(totals.roundingAmount));

        const isEmpty = state.cart.length === 0;
        document.getElementById("btnHoldOrder").disabled = isEmpty;
        document.getElementById("btnCheckout").disabled = isEmpty;
    }

    function validateCustomerInput() {
        const input = document.getElementById("customerName");
        const err = document.getElementById("customerError");
        if (!input) return false;

        const name = input.value.trim();
        if (name.length < 2) {
            if (err) err.hidden = false;
            input.focus();
            showIslandToast("Harap isi nama pelanggan minimal 2 huruf!", "warning");
            return false;
        }
        if (err) err.hidden = true;
        return name;
    }

    /* ------------------------------------------------------------------------
       9. ANTREAN PENDING, CHECKOUT PEMBAYARAN & STRUK DIGITAL
       ------------------------------------------------------------------------ */
    function holdCurrentOrder() {
        const customerName = validateCustomerInput();
        if (!customerName || state.cart.length === 0) return;

        const totals = calculateTotals();
        const pendingItem = {
            id: "ANT-" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 10),
            createdAt: Date.now(),
            customer: customerName,
            deviceId: getDeviceId(),
            orderType: state.orderType,
            time: formatDateTime(new Date()),
            items: JSON.parse(JSON.stringify(state.cart)),
            totals: totals
        };

        localPendingIds[pendingItem.id] = true;
        state.pendingOrders.unshift(pendingItem);
        saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
        dbSet("pendingOrders/" + pendingItem.deviceId + "/" + pendingItem.id, pendingItem, function () {
            // Ditolak database: kembalikan pesanan ke keranjang agar tidak hilang
            state.pendingOrders = state.pendingOrders.filter(function (p) { return p.id !== pendingItem.id; });
            saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
            state.cart = pendingItem.items;
            const nameInput = document.getElementById("customerName");
            if (nameInput) nameInput.value = pendingItem.customer;
            renderCart();
            renderPendingOrders();
            showIslandToast("Pesanan belum terkirim ke kasir. Pesananmu dikembalikan ke keranjang.", "error");
        });

        state.cart = [];
        document.getElementById("customerName").value = "";
        renderCart();
        renderPendingOrders();
        Sfx.play("queue");
        showIslandToast("Pesanan atas nama " + customerName + " masuk antrean!");

        // tutup panel keranjang di mobile
        const dock = document.getElementById("cartSection");
        if (dock) dock.classList.remove("open");
        document.body.classList.remove("cart-open");
    }

    function renderPendingOrders() {
        updateHeroStats();
        const grid = document.getElementById("pendingOrdersGrid");
        const badge = document.getElementById("pendingBadge");
        if (badge) {
            badge.textContent = state.pendingOrders.length;
            badge.hidden = state.pendingOrders.length === 0;
        }
        if (!grid) return;

        if (state.pendingOrders.length === 0) {
            grid.innerHTML =
                '<div class="glass-panel" style="grid-column:1/-1;text-align:center;padding:30px;">' +
                '<p style="color:var(--text-secondary);">Tidak ada pesanan dalam antrean saat ini.</p>' +
                '</div>';
            return;
        }

        grid.innerHTML = state.pendingOrders.map(function (ord) {
            const listHtml = ord.items.map(function (it) {
                return '<div class="rc-line"><span>' + escapeHtml(it.name) + ' x' + it.qty + '</span><span>' + formatRupiah(it.price * it.qty) + '</span></div>';
            }).join("");

            return (
                '<article class="pending-card">' +
                    '<div>' +
                        '<div class="dock-title-row">' +
                            '<strong>' + escapeHtml(ord.customer) + '</strong>' +
                            '<span class="prod-cat-pill">' + escapeHtml(ord.orderType) + '</span>' +
                        '</div>' +
                        '<small style="color:var(--text-secondary);font-size:0.74rem;">' + ord.id + ' • ' + ord.time + '</small>' +
                        '<div style="margin-top:10px;">' + listHtml + '</div>' +
                    '</div>' +
                    '<div>' +
                        '<div class="price-row grand" style="margin-bottom:10px;"><span>Total</span><strong>' + formatRupiah(ord.totals.grandTotal) + '</strong></div>' +
                        (isAdminLoggedIn()
                            ? '<div class="dock-cta-grid">' +
                                '<button type="button" class="tbl-btn danger btn-del-pending" data-id="' + ord.id + '">Hapus</button>' +
                                '<button type="button" class="island-action-btn btn-resume-pending" data-id="' + ord.id + '">Lanjutkan Bayar</button>' +
                              '</div>'
                            : '<div class="queue-status"><i class="fa-solid fa-hourglass-half"></i> Menunggu diproses kasir</div>') +
                    '</div>' +
                '</article>'
            );
        }).join("");

        grid.querySelectorAll(".btn-resume-pending").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const id = this.dataset.id;
                const idx = state.pendingOrders.findIndex(function (p) { return p.id === id; });
                if (idx === -1) return;

                const selected = state.pendingOrders.splice(idx, 1)[0];
                saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
                dbRemove("pendingOrders/" + (selected.deviceId || getDeviceId()) + "/" + id);

                state.cart = selected.items;
                document.getElementById("customerName").value = selected.customer;
                renderCart();
                renderPendingOrders();
                switchPage("menu-page");
                openPaymentModal();
            });
        });

        grid.querySelectorAll(".btn-del-pending").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const id = this.dataset.id;
                const target = state.pendingOrders.find(function (p) { return p.id === id; });
                state.pendingOrders = state.pendingOrders.filter(function (p) { return p.id !== id; });
                saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
                dbRemove("pendingOrders/" + ((target && target.deviceId) || getDeviceId()) + "/" + id);
                renderPendingOrders();
                showIslandToast("Antrean dihapus.");
            });
        });
    }

    function openPaymentModal() {
        if (!isAdminLoggedIn()) {
            showIslandToast("Pembayaran hanya bisa diproses oleh kasir (admin).", "warning");
            return;
        }
        const customerName = validateCustomerInput();
        if (!customerName || state.cart.length === 0) return;

        const totals = calculateTotals();
        document.getElementById("modalTotal").textContent = formatRupiah(totals.grandTotal);
        document.getElementById("cashAmount").value = totals.grandTotal;
        updateCashChange();

        const qrisRef = document.getElementById("qrisRefCode");
        if (qrisRef) qrisRef.textContent = "QRIS-" + totals.grandTotal;

        openModal("paymentModal");
    }

    function updateCashChange() {
        const totals = calculateTotals();
        const paid = Number(document.getElementById("cashAmount").value) || 0;
        const change = Math.max(0, paid - totals.grandTotal);
        document.getElementById("changeAmount").textContent = formatRupiah(change);
    }

    function completeTransaction() {
        if (!isAdminLoggedIn()) return;
        const customerName = validateCustomerInput();
        if (!customerName || state.cart.length === 0) return;

        const totals = calculateTotals();
        const payMethodInput = document.querySelector('input[name="payMethod"]:checked');
        const method = payMethodInput ? payMethodInput.value : "Cash";
        let paidAmount = totals.grandTotal;
        let changeAmount = 0;

        if (method === "Cash") {
            paidAmount = Number(document.getElementById("cashAmount").value) || 0;
            if (paidAmount < totals.grandTotal) {
                showIslandToast("Nominal uang tunai masih kurang dari total tagihan!", "error");
                return;
            }
            changeAmount = paidAmount - totals.grandTotal;
        }

        const cashierName = state.adminSession.name;
        const newOrder = {
            id: "RHN-" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 10),
            createdAt: Date.now(),
            time: formatDateTime(new Date()),
            customer: customerName,
            orderType: state.orderType,
            cashier: cashierName,
            method: method,
            items: JSON.parse(JSON.stringify(state.cart)),
            subtotal: totals.subtotal,
            discount: totals.discountAmount,
            eventName: totals.eventName,
            tax: totals.taxAmount,
            service: totals.serviceAmount,
            rounding: totals.roundingAmount,
            grandTotal: totals.grandTotal,
            paid: paidAmount,
            change: changeAmount
        };

        state.orders.unshift(newOrder);
        saveStorage(STORAGE_KEYS.ORDERS, state.orders);
        dbSet("orders/" + newOrder.id, newOrder);

        state.cart = [];
        document.getElementById("customerName").value = "";
        closeModal("paymentModal");
        renderCart();
        renderHistoryAndReports();
        showReceiptModal(newOrder);
        Sfx.play("pay");
        showIslandToast("Transaksi " + newOrder.id + " berhasil diselesaikan!");
        if (state.settings.autoPrint) setTimeout(function () { window.print(); }, 500);
    }

    function showReceiptModal(order) {
        document.getElementById("rcStoreName").textContent = state.settings.storeName;
        document.getElementById("rcStoreAddress").textContent = state.settings.receiptShowAddress === false ? "" : [state.settings.address, state.settings.phone].filter(Boolean).join(" • ");
        document.getElementById("thermalReceiptContent").style.setProperty("--paper", (state.settings.receiptWidth === "58" ? 58 : 80) + "mm");
        document.getElementById("rcTrxId").textContent = order.id;
        document.getElementById("rcDateTime").textContent = order.time;
        document.getElementById("rcCashierName").textContent = order.cashier;
        document.getElementById("rcCustomer").textContent = order.customer + " (" + order.orderType + ")";

        const itemsHtml = order.items.map(function (it) {
            return '<div class="rc-line"><span>' + escapeHtml(it.name) + ' x' + it.qty + '</span><span>' + formatRupiah(it.price * it.qty) + '</span></div>';
        }).join("");
        document.getElementById("rcItemsList").innerHTML = itemsHtml;

        document.getElementById("rcSubtotal").textContent = formatRupiah(order.subtotal);
        document.getElementById("rcTax").textContent = formatRupiah(order.tax);
        document.getElementById("rcGrandTotal").textContent = formatRupiah(order.grandTotal);
        document.getElementById("rcPayMethod").textContent = order.method;
        document.getElementById("rcPaid").textContent = formatRupiah(order.paid);
        document.getElementById("rcChange").textContent = formatRupiah(order.change);
        [["rcRowDiscount", "rcDiscount", order.discount, "-"], ["rcRowService", "rcService", order.service, ""], ["rcRowRounding", "rcRounding", order.rounding, ""]].forEach(function (r) {
            const row = document.getElementById(r[0]);
            if (!row) return;
            row.hidden = !(Number(r[2]) > 0);
            document.getElementById(r[1]).textContent = r[3] + formatRupiah(r[2] || 0);
        });
        const foot = document.getElementById("rcFooter");
        if (foot) foot.textContent = state.settings.receiptFooter || "";

        openModal("receiptModal");
    }

    /* ------------------------------------------------------------------------
       10. RIWAYAT TRANSAKSI, LAPORAN PENJUALAN & EXPORT CSV
       ------------------------------------------------------------------------ */
    function renderHistoryAndReports() {
        const histBody = document.getElementById("historyTableBody");
        if (histBody) {
            if (state.orders.length === 0) {
                histBody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-secondary);">Belum ada transaksi tercatat.</td></tr>';
            } else {
                histBody.innerHTML = state.orders.map(function (ord) {
                    return (
                        "<tr>" +
                            "<td><strong>" + ord.id + "</strong></td>" +
                            "<td>" + ord.time + "</td>" +
                            "<td>" + escapeHtml(ord.customer) + "</td>" +
                            "<td>" + escapeHtml(ord.orderType) + "</td>" +
                            "<td>" + escapeHtml(ord.method) + "</td>" +
                            "<td><strong>" + formatRupiah(ord.grandTotal) + "</strong></td>" +
                            "<td><div class='row-actions'><button type='button' class='tbl-btn btn-reprint' data-id='" + ord.id + "'><i class='fa-solid fa-receipt'></i> Struk</button><button type='button' class='tbl-btn danger btn-del-order' data-id='" + ord.id + "'><i class='fa-solid fa-trash'></i> Hapus</button></div></td>" +
                        "</tr>"
                    );
                }).join("");

                histBody.querySelectorAll(".btn-del-order").forEach(function (btn) {
                    btn.addEventListener("click", function () {
                        const id = btn.dataset.id;
                        armConfirm(btn, function () {
                            state.orders = state.orders.filter(function (o) { return o.id !== id; });
                            saveStorage(STORAGE_KEYS.ORDERS, state.orders);
                            dbRemove("orders/" + id);
                            renderHistoryAndReports();
                            Sfx.play("remove");
                            showIslandToast("Transaksi " + id + " dihapus dari riwayat.");
                        });
                    });
                });

                histBody.querySelectorAll(".btn-reprint").forEach(function (btn) {
                    btn.addEventListener("click", function () {
                        const found = state.orders.find(function (o) { return o.id === this.dataset.id; }.bind(this));
                        if (found) showReceiptModal(found);
                    });
                });
            }
        }

        // Hitung KPI & Agregasi Produk Terjual
        let totalRevenue = 0;
        const productSalesMap = {};

        state.orders.forEach(function (ord) {
            totalRevenue += ord.grandTotal;
            ord.items.forEach(function (it) {
                if (!productSalesMap[it.name]) {
                    productSalesMap[it.name] = {
                        name: it.name,
                        category: it.category || "umum",
                        qty: 0,
                        revenue: 0
                    };
                }
                productSalesMap[it.name].qty += it.qty;
                productSalesMap[it.name].revenue += it.price * it.qty;
            });
        });

        const salesArray = Object.values(productSalesMap).sort(function (a, b) {
            return b.qty - a.qty;
        });

        const revEl = document.getElementById("statTotalRevenue");
        const ordEl = document.getElementById("statTotalOrders");
        const topEl = document.getElementById("statTopProduct");
        if (revEl) animateMoney(revEl, totalRevenue);
        if (ordEl) animateCount(ordEl, state.orders.length);
        if (topEl) topEl.textContent = salesArray.length > 0 ? salesArray[0].name : "-";

        const repBody = document.getElementById("reportTableBody");
        if (repBody) {
            if (salesArray.length === 0) {
                repBody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-secondary);">Belum ada data penjualan.</td></tr>';
            } else {
                repBody.innerHTML = salesArray.map(function (row) {
                    return (
                        "<tr>" +
                            "<td><strong>" + escapeHtml(row.name) + "</strong></td>" +
                            "<td>" + escapeHtml(row.category) + "</td>" +
                            "<td>" + row.qty + " unit</td>" +
                            "<td><strong>" + formatRupiah(row.revenue) + "</strong></td>" +
                        "</tr>"
                    );
                }).join("");
            }
        }
    }

    /* ------------------------------------------------------------------------
       11. KELOLA PRODUK & PENGATURAN TOKO (KHUSUS ADMIN)
       ------------------------------------------------------------------------ */
    function renderAdminCatalogTable() {
        const tbody = document.getElementById("adminCatalogTableBody");
        if (!tbody) return;

        tbody.innerHTML = state.products.map(function (p) {
            return (
                "<tr>" +
                    "<td><div class='prod-cell'><span class='prod-thumb'>" + (p.image ? "<img src='" + escapeHtml(p.image) + "' alt='' loading='lazy' onerror='this.remove()'>" : "") + "<b class='thumb-mono'>" + escapeHtml(monogram(p.name)) + "</b>" + "</span><strong>" + escapeHtml(p.name) + "</strong></div></td>" +
                    "<td>" + escapeHtml(p.category) + "</td>" +
                    "<td>" + formatRupiah(p.price) + "</td>" +
                    "<td style='display:flex;gap:6px;'>" +
                        "<button type='button' class='tbl-btn btn-edit-prod' data-id='" + p.id + "'>Edit</button>" +
                        "<button type='button' class='tbl-btn danger btn-del-prod' data-id='" + p.id + "'>Hapus</button>" +
                    "</td>" +
                "</tr>"
            );
        }).join("");

        tbody.querySelectorAll(".btn-edit-prod").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const prod = state.products.find(function (item) { return item.id === this.dataset.id; }.bind(this));
                if (prod) openProductForm(prod);
            });
        });

        tbody.querySelectorAll(".btn-del-prod").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const id = this.dataset.id;
                state.products = state.products.filter(function (item) { return item.id !== id; });
                saveStorage(STORAGE_KEYS.PRODUCTS, state.products);
                dbRemove("products/" + id);
                renderCatalog();
                renderAdminCatalogTable();
                showIslandToast("Produk berhasil dihapus dari katalog.");
            });
        });
    }

    function initAdminCrudAndSettings() {
        fillSettingsForm();
        bindSettingsHub();

        const btnOpenAdd = document.getElementById("btnOpenAddProduct");
        if (btnOpenAdd) {
            btnOpenAdd.addEventListener("click", function () { openProductForm(null); });
        }

        const crudForm = document.getElementById("productCrudForm");
        if (crudForm) {
            const fileInput = document.getElementById("prodImageFile");
            if (fileInput) fileInput.addEventListener("change", function () {
                const f = fileInput.files && fileInput.files[0];
                fileInput.value = "";
                if (!f) return;
                if (!/^image\//.test(f.type)) { showIslandToast("File harus berupa gambar (JPG, PNG, WebP).", "warning"); return; }
                readImageFile(f, function (data) {
                    if (!data) { showIslandToast("Gambar tidak bisa dibaca.", "error"); return; }
                    setProdImage(data);
                    Sfx.play("add");
                });
            });
            const btnRemoveImg = document.getElementById("btnRemoveProdImage");
            if (btnRemoveImg) btnRemoveImg.addEventListener("click", function () { setProdImage(""); });

            const btnDel = document.getElementById("btnDeleteProduct");
            if (btnDel) btnDel.addEventListener("click", function () {
                const id = document.getElementById("prodId").value;
                if (!id) return;
                armConfirm(btnDel, function () {
                    state.products = state.products.filter(function (p) { return p.id !== id; });
                    saveStorage(STORAGE_KEYS.PRODUCTS, state.products);
                    dbRemove("products/" + id);
                    closeModal("productFormModal");
                    renderCatalog();
                    renderAdminCatalogTable();
                    Sfx.play("remove");
                    showIslandToast("Produk berhasil dihapus dari katalog.");
                });
            });

            crudForm.addEventListener("submit", function (e) {
                e.preventDefault();
                if (!isAdminLoggedIn()) return;

                const id = document.getElementById("prodId").value;
                const name = document.getElementById("prodName").value.trim();
                const category = document.getElementById("prodCategory").value;
                const price = Number(document.getElementById("prodPrice").value);
                const icon = document.getElementById("prodIcon").value;
                const desc = document.getElementById("prodDesc").value.trim();
                const image = document.getElementById("prodImageData").value;
                const variants = parseVariants(document.getElementById("prodVariants").value, price);

                if (name.length < 2 || price < 1000) {
                    showIslandToast("Isi nama produk dan harga minimal Rp 1.000!", "warning");
                    return;
                }

                let savedProduct = null;
                if (id) {
                    const target = state.products.find(function (p) { return p.id === id; });
                    if (target) {
                        target.name = name; target.category = category; target.price = price; target.icon = icon;
                        target.desc = desc || "Perlengkapan olahraga berkualitas";
                        if (image) target.image = image; else delete target.image;
                        if (variants.length) target.variants = variants; else delete target.variants;
                        savedProduct = target;
                    }
                    showIslandToast("Produk diperbarui!");
                } else {
                    savedProduct = {
                        id: "PRD-" + Date.now().toString().slice(-6),
                        name: name, category: category, price: price, icon: icon,
                        desc: desc || "Koleksi terbaru ReizyySport",
                        sort: Date.now()
                    };
                    if (image) savedProduct.image = image;
                    if (variants.length) savedProduct.variants = variants;
                    state.products.unshift(savedProduct);
                    showIslandToast("Produk baru berhasil ditambahkan!");
                }
                Sfx.play("success");
                if (savedProduct) dbSet("products/" + savedProduct.id, savedProduct);

                saveStorage(STORAGE_KEYS.PRODUCTS, state.products);
                closeModal("productFormModal");
                renderCatalog();
                renderAdminCatalogTable();
            });
        }
    }

    function parseVariants(text, basePrice) {
        return String(text || "").split("\n").map(function (line) {
            const parts = line.split("|");
            const label = parts[0].trim();
            const price = parts.length > 1 ? Number(parts[1].replace(/[^\d]/g, "")) : Number(basePrice);
            return label && isFinite(price) && price > 0 ? { label: label, price: price } : null;
        }).filter(Boolean);
    }

    function readImageFile(file, done) {
        const rd = new FileReader();
        rd.onerror = function () { done(""); };
        rd.onload = function () {
            const img = new Image();
            img.onerror = function () { done(""); };
            img.onload = function () {
                const max = 560, sc = Math.min(1, max / Math.max(img.width, img.height));
                const cv = document.createElement("canvas");
                cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
                const cx = cv.getContext("2d");
                cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
                cx.drawImage(img, 0, 0, cv.width, cv.height);
                done(cv.toDataURL("image/jpeg", 0.82));
            };
            img.src = rd.result;
        };
        rd.readAsDataURL(file);
    }

    function setProdImage(data) {
        document.getElementById("prodImageData").value = data || "";
        const box = document.getElementById("prodImgPreview");
        box.innerHTML = data ? '<img src="' + escapeHtml(data) + '" alt="Pratinjau gambar">' : '<i class="fa-regular fa-image"></i>';
        document.getElementById("btnRemoveProdImage").hidden = !data;
    }

    function openProductForm(prod) {
        if (!isAdminLoggedIn()) { showIslandToast("Hanya admin yang bisa mengelola produk.", "warning"); return; }
        document.getElementById("productCrudForm").reset();
        document.getElementById("prodId").value = prod ? prod.id : "";
        document.getElementById("productFormTitle").innerHTML = prod ? '<i class="fa-solid fa-pen"></i> Edit Produk' : '<i class="fa-solid fa-box-open"></i> Tambah Produk Baru';
        if (prod) {
            document.getElementById("prodName").value = prod.name;
            document.getElementById("prodCategory").value = prod.category;
            document.getElementById("prodPrice").value = prod.price;
            document.getElementById("prodIcon").value = prod.icon || "fa-shirt";
            document.getElementById("prodDesc").value = prod.desc || "";
            document.getElementById("prodVariants").value = (prod.variants || []).map(function (v) { return v.label + " | " + v.price; }).join("\n");
        }
        setProdImage(prod && prod.image ? prod.image : "");
        document.getElementById("btnDeleteProduct").hidden = !prod;
        openModal("productFormModal");
    }

    /* ------------------------------------------------------------------------
       12. NAVIGASI HALAMAN, MODAL & EVENT LISTENERS UTAMA
       ------------------------------------------------------------------------ */
    function switchPage(pageId) {
        const curPage = document.querySelector(".page-content.active");
        const pageChanged = !curPage || curPage.id !== pageId;
        // Cegah Tamu membuka halaman khusus Admin
        if ((pageId === "history-page" || pageId === "report-page" || pageId === "settings-page") && !isAdminLoggedIn()) {
            showIslandToast("Halaman ini khusus Administrator. Silakan Login Admin.", "warning");
            return;
        }

        document.querySelectorAll(".island-nav .nav-link").forEach(function (link) {
            link.classList.toggle("active", link.dataset.page === pageId);
        });

        document.querySelectorAll(".page-content").forEach(function (sec) {
            sec.classList.toggle("active", sec.id === pageId);
        });
        if (pageChanged) Sfx.play("nav");
    }

    function openModal(id) {
        const el = document.getElementById(id);
        if (el) { if (!el.classList.contains("active")) Sfx.play("open"); el.classList.add("active"); }
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (el) { if (el.classList.contains("active")) Sfx.play("close"); el.classList.remove("active"); }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function initMainPosListeners() {
        // Navigasi utama
        document.querySelectorAll(".island-nav .nav-link").forEach(function (link) {
            link.addEventListener("click", function (e) {
                e.preventDefault();
                switchPage(this.dataset.page);
            });
        });

        // Filter Kategori
        document.querySelectorAll("#categoryContainer .cat-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll("#categoryContainer .cat-btn").forEach(function (b) {
                    b.classList.remove("active");
                });
                this.classList.add("active");
                state.activeCategory = this.dataset.category;
                renderCatalog();
            });
        });

        // Pencarian Real-Time dengan jQuery
        let searchTimer = null;
        $("#searchInput").on("input", function () {
            const v = $(this).val().trim();
            $("#btnClearSearch").attr("hidden", v.length === 0);
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () { state.searchQuery = v; renderCatalog(); }, 140);
        });
        $("#menuGrid").on("click", ".card-admin-btn", function (e) {
            e.stopPropagation();
            const id = this.dataset.edit;
            const p = state.products.find(function (x) { return x.id === id; });
            if (p) openProductForm(p);
        });
        $("#menuGrid").on("click", ".add-product-tile", function () { Sfx.play("add"); openProductForm(null); });
        $("#menuGrid").on("click", ".product-island-card", function (e) {
            if ($(e.target).closest(".card-admin-btn").length) return;
            handleProductClick($(this).data("id"));
        });

        $("#btnClearSearch").on("click", function () {
            $("#searchInput").val("");
            state.searchQuery = "";
            $(this).attr("hidden", true);
            renderCatalog();
        });

        // Tipe Pelanggan
        document.querySelectorAll("#orderTypeGroup .type-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll("#orderTypeGroup .type-btn").forEach(function (b) {
                    b.classList.remove("active");
                });
                this.classList.add("active");
                state.orderType = this.dataset.type;
            });
        });

        // Konfirmasi Pilihan Varian Produk
        const btnConfirmVariant = document.getElementById("btnConfirmVariant");
        if (btnConfirmVariant) {
            btnConfirmVariant.addEventListener("click", function () {
                const prod = state.selectedVariantProduct;
                if (!prod) return;
                const idx = Number(document.getElementById("variantSelect").value) || 0;
                const variant = prod.variants[idx];
                addToCart({
                    cartKey: prod.id + "-" + idx,
                    id: prod.id,
                    name: prod.name + " (" + variant.label + ")",
                    category: prod.category,
                    price: variant.price,
                    qty: 1
                });
                closeModal("variantModal");
            });
        }

        // Aksi Keranjang: Kosongkan, Antrekan, Bayar
        const btnClear = document.getElementById("btnClearCart");
        if (btnClear) {
            btnClear.addEventListener("click", function () {
                state.cart = [];
                renderCart();
                Sfx.play("remove");
                showIslandToast("Keranjang dikosongkan.");
            });
        }

        const btnHold = document.getElementById("btnHoldOrder");
        if (btnHold) btnHold.addEventListener("click", holdCurrentOrder);

        const btnCheckout = document.getElementById("btnCheckout");
        if (btnCheckout) btnCheckout.addEventListener("click", openPaymentModal);

        // Metode Pembayaran (Cash vs QRIS)
        document.querySelectorAll('input[name="payMethod"]').forEach(function (radio) {
            radio.addEventListener("change", function () {
                document.querySelectorAll(".pay-option").forEach(function (lbl) {
                    lbl.classList.remove("active");
                });
                this.closest(".pay-option").classList.add("active");

                const isQris = this.value === "QRIS";
                document.getElementById("cashSection").hidden = isQris;
                document.getElementById("qrisSection").hidden = !isQris;
            });
        });

        // Tombol Uang Cepat & Input Tunai
        document.querySelectorAll(".btn-quick").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const totals = calculateTotals();
                const val = this.dataset.val === "exact" ? totals.grandTotal : Number(this.dataset.val);
                document.getElementById("cashAmount").value = val;
                updateCashChange();
            });
        });

        const cashInput = document.getElementById("cashAmount");
        if (cashInput) cashInput.addEventListener("input", updateCashChange);

        const btnConfirmPay = document.getElementById("btnConfirmPay");
        if (btnConfirmPay) btnConfirmPay.addEventListener("click", completeTransaction);

        const btnPrint = document.getElementById("btnPrintReceipt");
        if (btnPrint) btnPrint.addEventListener("click", function () { window.print(); });

        const btnExport = document.getElementById("btnExportCSV");
        if (btnExport) btnExport.addEventListener("click", exportSalesToStyledTable);
        const btnRaw = document.getElementById("btnExportRawCSV");
        if (btnRaw) btnRaw.addEventListener("click", exportSalesToCSV);
        const btnXlsx = document.getElementById("btnExportXLSX");
        if (btnXlsx) btnXlsx.addEventListener("click", exportSalesToExcel);

        // Tutup Modal
        document.querySelectorAll(".modal-close").forEach(function (btn) {
            btn.addEventListener("click", function () {
                closeModal(this.dataset.close);
            });
        });

        // Mobile Cart Drawer Toggle
        const mobileCartBtn = document.getElementById("mobileCartToggle");
        const mobileCloseCart = document.getElementById("mobileCloseCart");
        const cartSection = document.getElementById("cartSection");
        if (mobileCartBtn && cartSection) {
            mobileCartBtn.addEventListener("click", function () {
                cartSection.classList.add("open");
                document.body.classList.add("cart-open");
            });
        }
        if (mobileCloseCart && cartSection) {
            mobileCloseCart.addEventListener("click", function () {
                cartSection.classList.remove("open");
                document.body.classList.remove("cart-open");
            });
        }
        const backdrop = document.getElementById("mobileBackdrop");
        if (backdrop && cartSection) {
            backdrop.addEventListener("click", function () {
                cartSection.classList.remove("open");
                document.body.classList.remove("cart-open");
            });
        }

        // Pulau header mengecil saat halaman di-scroll
        let scrolled = false, ticking = false;
        function syncIslandScroll() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                ticking = false;
                const s = window.scrollY > 24;
                if (s !== scrolled) { scrolled = s; document.body.classList.toggle("is-scrolled", s); }
            });
        }
        window.addEventListener("scroll", syncIslandScroll, { passive: true });
        syncIslandScroll();
    }

    /* ------------------------------------------------------------------------
       12B. SINKRONISASI REALTIME DATABASE
       Struktur: reizyysport/{products, settings, meta, orders, pendingOrders/{deviceId}/{id}}
       ------------------------------------------------------------------------ */
    let adminListeners = [];
    let remoteSeeded = false;
    let remoteProductsEmpty = false;
    let remoteCatalogVersion = 1;
    let catalogUpgrading = false;
    let lastRemoteProducts = [];

    // Tambahkan produk bawaan versi baru ke Firebase (sekali saja, oleh admin)
    function maybeUpgradeCatalog() {
        if (!fbReady || !isAdminLoggedIn() || remoteProductsEmpty || catalogUpgrading) return;
        if (remoteCatalogVersion >= CATALOG_VERSION) return;
        const res = withNewDefaults(lastRemoteProducts);
        const updates = { "meta/catalogVersion": CATALOG_VERSION };
        res.added.forEach(function (p) { updates["products/" + p.id] = p; });
        catalogUpgrading = true;
        dbRef("").update(updates).then(function () {
            remoteCatalogVersion = CATALOG_VERSION;
            if (res.added.length) showIslandToast(res.added.length + " produk baru ditambahkan ke katalog.", "info");
        }).catch(dbError).then(function () { catalogUpgrading = false; });
    }
    let pendingBootstrapped = false;
    let connectedOnce = false;
    const knownPendingIds = {};
    const localPendingIds = {};
    let pendingListener = { ref: null, handler: null, mode: null };

    function dbRef(path) { return fbDb.ref(path ? DB_ROOT + "/" + path : DB_ROOT); }

    function maybeSeedDefaults() {
        maybeUpgradeCatalog();
        if (!fbReady || !isAdminLoggedIn() || remoteSeeded || !remoteProductsEmpty) return;
        remoteSeeded = true;
        const updates = { "meta/seeded": true, "meta/catalogVersion": CATALOG_VERSION };
        cloneData(DEFAULT_PRODUCTS).forEach(function (p) { updates["products/" + p.id] = p; });
        dbRef("").update(updates).then(function () {
            showIslandToast("Katalog awal disimpan ke Realtime Database.", "info");
        }).catch(function (err) { remoteSeeded = false; dbError(err); });
    }

    // Admin membaca semua antrean (/pendingOrders/{device}/{id}); tamu hanya folder perangkatnya sendiri
    // Menelusuri struktur apa pun (/{id} lama atau /{device}/{id} baru) dan hanya
    // mengambil objek yang benar-benar berupa pesanan; sisanya diabaikan.
    function flattenPending(val) {
        const found = [];
        (function walk(node, depth) {
            if (!node || typeof node !== "object" || depth > 2) return;
            if (typeof node.id === "string" && node.items) { found.push(node); return; }
            Object.keys(node).forEach(function (k) { walk(node[k], depth + 1); });
        })(val, 0);
        return cleanPending(found);
    }

    function attachPendingListener() {
        const mode = isAdminLoggedIn() ? "admin" : "guest";
        if (pendingListener.mode === mode) return;
        if (pendingListener.ref) pendingListener.ref.off("value", pendingListener.handler);
        pendingListener.mode = mode;
        pendingBootstrapped = false;

        if (mode === "guest") {
            const myId = getDeviceId();
            state.pendingOrders = state.pendingOrders.filter(function (o) { return o.deviceId === myId; });
            saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
            renderPendingOrders();
        }

        const path = mode === "admin" ? "pendingOrders" : "pendingOrders/" + getDeviceId();
        pendingListener.ref = dbRef(path);
        pendingListener.handler = function (snap) {
            let list = flattenPending(snap.val()).sort(byNewest);
            // Tamu hanya boleh melihat pesanan perangkatnya sendiri
            if (mode === "guest") {
                const myId = getDeviceId();
                list = list.filter(function (o) { return o.deviceId === myId; });
            }
            if (pendingBootstrapped && mode === "admin") {
                list.forEach(function (o) {
                    if (!knownPendingIds[o.id] && !localPendingIds[o.id]) {
                        showIslandToast("Antrean baru dari " + o.customer, "info", true);
                        if (state.settings.queueAlert) Sfx.play("bell");
                    }
                });
            }
            list.forEach(function (o) { knownPendingIds[o.id] = true; });
            pendingBootstrapped = true;
            state.pendingOrders = list;
            saveStorage(STORAGE_KEYS.PENDING, state.pendingOrders);
            renderPendingOrders();
        };
        pendingListener.ref.on("value", pendingListener.handler, dbError);
    }

    function startFirebaseSync() {
        fbDb.ref(".info/connected").on("value", function (snap) {
            const was = fbConnected;
            fbConnected = snap.val() === true;
            applyAccessRoleUI();
            if (connectedOnce && fbConnected && !was) showIslandToast("Terhubung kembali ke database.", "info");
            if (connectedOnce && !fbConnected && was) showIslandToast("Koneksi database terputus. Perubahan disimpan lokal dulu.", "warning");
            if (fbConnected) connectedOnce = true;
        });

        // Produk: dibaca semua orang
        dbRef("meta/seeded").once("value").then(function (s) {
            remoteSeeded = s.val() === true;
            return dbRef("meta/catalogVersion").once("value").then(function (v) {
                remoteCatalogVersion = Number(v.val()) || 1;
            });
        }).catch(function () {}).then(function () {
            dbRef("products").on("value", function (snap) {
                const list = cleanProducts(snap.val());
                remoteProductsEmpty = list.length === 0;
                lastRemoteProducts = list;
                if (!remoteProductsEmpty) {
                    // Katalog di Firebase belum versi terbaru: tampilkan juga produk bawaan baru
                    const shown = remoteCatalogVersion < CATALOG_VERSION ? withNewDefaults(list).list : list;
                    state.products = shown.sort(function (a, b) { return (b.sort || 0) - (a.sort || 0); });
                } else {
                    state.products = remoteSeeded ? [] : cloneData(DEFAULT_PRODUCTS);
                }
                saveStorage(STORAGE_KEYS.PRODUCTS, state.products);
                renderCatalog();
                renderAdminCatalogTable();
                maybeSeedDefaults();
            }, dbError);
        });

        // Pengaturan toko
        dbRef("settings").on("value", function (snap) {
            const v = snap.val();
            if (v) {
                state.settings = Object.assign({}, DEFAULT_SETTINGS, v);
                saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
            }
            fillSettingsForm();
            renderCart();
            updateEventBanner();
        }, dbError);

        // Status login: hanya email di ADMIN_EMAILS yang menjadi admin
        fbAuth.onAuthStateChanged(function (user) {
            const allowed = !!user && isAdminEmail(user.email);
            if (user && !allowed) {
                fbAuth.signOut();
                showIslandToast("Akun ini tidak memiliki akses Admin.", "error");
            }
            if (allowed) {
                state.adminSession = { name: state.settings.cashierName || user.email, email: user.email, uid: user.uid, loginAt: new Date().toISOString() };
                saveStorage(STORAGE_KEYS.SESSION, state.adminSession);
                attachAdminListeners();
            } else {
                state.adminSession = null;
                localStorage.removeItem(STORAGE_KEYS.SESSION);
                detachAdminListeners();
            }
            applyAccessRoleUI();
            attachPendingListener();
            maybeSeedDefaults();
        });
    }

    function attachAdminListeners() {
        if (adminListeners.length) return;
        const ordersRef = dbRef("orders");
        ordersRef.on("value", function (snap) {
            state.orders = cleanOrders(snap.val()).sort(byNewest);
            saveStorage(STORAGE_KEYS.ORDERS, state.orders);
            renderHistoryAndReports();
        }, dbError);
        adminListeners.push(ordersRef);

        // Kotak masuk: pesan dari halaman Bantuan & Kontak
        const msgRef = dbRef("messages");
        msgRef.on("value", function (snap) {
            inboxMessages = cleanMessages(snap.val());
            renderInbox();
        }, dbError);
        adminListeners.push(msgRef);
    }

    function detachAdminListeners() {
        adminListeners.forEach(function (ref) { ref.off(); });
        adminListeners = [];
        if (fbReady) { inboxMessages = []; renderInbox(); }
        if (state.orders.length) {
            state.orders = [];
            localStorage.removeItem(STORAGE_KEYS.ORDERS);
            renderHistoryAndReports();
        }
    }

    /* ------------------------------------------------------------------------
       12C. HALAMAN BANTUAN & KONTAK (kontak.html)
       ------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------------
       12D. KOTAK MASUK PESAN KONTAK
       Firebase aktif  → pesan disimpan di /reizyysport/messages/{id}, dibaca admin
                          di Kelola toko → Pesan Masuk (realtime, di perangkat mana pun).
       Firebase mati   → pesan hanya tersimpan di localStorage browser pengirim.
       ------------------------------------------------------------------------ */
    const MESSAGES_KEY = "reizyysport_messages_v2";
    let inboxMessages = [];

    function cleanMessages(val) {
        return mapToList(val).filter(function (m) {
            return m && typeof m === "object" && typeof m.name === "string" && typeof m.message === "string";
        }).sort(function (a, b) { return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0); });
    }

    function renderInbox() {
        const list = document.getElementById("inboxList");
        const badge = document.getElementById("inboxBadge");
        const count = document.getElementById("inboxCount");
        if (!fbReady) inboxMessages = cleanMessages(loadStorage(MESSAGES_KEY, []));
        const unread = inboxMessages.filter(function (m) { return !m.read; }).length;
        if (badge) { badge.textContent = unread; badge.hidden = unread === 0; }
        if (count) count.textContent = inboxMessages.length + " pesan • " + unread + " belum dibaca";
        if (!list) return;

        if (!inboxMessages.length) {
            list.innerHTML = '<p class="muted-note" style="text-align:center;padding:24px 0;">' +
                (fbReady ? "Belum ada pesan dari halaman Bantuan &amp; Kontak."
                         : "Firebase belum aktif: hanya pesan yang dikirim dari browser ini yang tampil.") + '</p>';
            return;
        }
        list.innerHTML = inboxMessages.map(function (m) {
            const subject = encodeURIComponent("Re: " + (m.topic || "Pesan") + " — ReizyySport");
            return '<article class="admin-request inbox-item' + (m.read ? "" : " is-unread") + '" data-id="' + escapeHtml(m.id || "") + '">' +
                '<div class="inbox-body">' +
                    '<div class="inbox-head"><strong>' + escapeHtml(m.name) + '</strong><span class="prod-cat-pill">' + escapeHtml(m.topic || "Lainnya") + '</span></div>' +
                    '<small>' + escapeHtml(m.email || "-") + ' • ' + escapeHtml(m.time || "") + '</small>' +
                    '<p>' + escapeHtml(m.message) + '</p>' +
                '</div>' +
                '<div class="admin-request-actions">' +
                    '<a class="tbl-btn" href="mailto:' + escapeHtml(m.email || "") + '?subject=' + subject + '"><i class="fa-solid fa-reply"></i> Balas</a>' +
                    (m.read ? "" : '<button type="button" class="tbl-btn" data-read><i class="fa-solid fa-check"></i> Dibaca</button>') +
                    '<button type="button" class="tbl-btn" data-del><i class="fa-solid fa-trash"></i> Hapus</button>' +
                '</div>' +
            '</article>';
        }).join("");

        list.onclick = function (e) {
            const btn = e.target.closest("[data-read], [data-del]");
            if (!btn) return;
            const id = btn.closest(".inbox-item").dataset.id;
            const apply = function (fn) {
                if (fbReady) return fn();
                const local = loadStorage(MESSAGES_KEY, []);
                saveStorage(MESSAGES_KEY, btn.hasAttribute("data-del")
                    ? local.filter(function (m) { return m.id !== id; })
                    : local.map(function (m) { if (m.id === id) m.read = true; return m; }));
                renderInbox();
            };
            if (btn.hasAttribute("data-read")) {
                apply(function () { dbRef("messages/" + id + "/read").set(true).catch(dbError); });
            } else {
                armConfirm(btn, function () {
                    apply(function () { dbRemove("messages/" + id); });
                    showIslandToast("Pesan dihapus.");
                });
            }
        };
    }

    function initContactPage() {
        const form = document.getElementById("contactForm");
        if (!form) return;

        // FAQ accordion dengan jQuery
        $(".faq-q").on("click", function () {
            const item = $(this).closest(".faq-item");
            const open = !item.hasClass("open");
            $(".faq-item.open").removeClass("open").find(".faq-a").slideUp(200);
            $(".faq-q").attr("aria-expanded", "false");
            if (open) {
                item.addClass("open").find(".faq-a").slideDown(220);
                $(this).attr("aria-expanded", "true");
            }
        });

        const KEY = MESSAGES_KEY;
        const sentEl = document.getElementById("sentCount");
        const destEl = document.getElementById("contactDest");
        if (destEl) destEl.innerHTML = fbReady
            ? '<i class="fa-solid fa-circle-check"></i> Pesan dikirim ke <strong>email admin</strong> dan <strong>Kotak Masuk</strong> di aplikasi kasir.'
            : '<i class="fa-solid fa-circle-check"></i> Pesan dikirim ke <strong>email admin</strong>.';
        function refreshSent() {
            if (sentEl) sentEl.textContent = loadStorage(KEY, []).length;
        }
        refreshSent();

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            clearAuthErrors();
            const data = {
                name: document.getElementById("cName").value.trim(),
                email: document.getElementById("cEmail").value.trim(),
                topic: document.getElementById("cTopic").value,
                message: document.getElementById("cMessage").value.trim()
            };
            let valid = true;
            if (data.name.length < 3) { setFieldError("errCName", "Nama minimal 3 karakter."); valid = false; }
            if (!isValidEmail(data.email)) { setFieldError("errCEmail", "Format email belum benar, contoh: nama@email.com."); valid = false; }
            if (!data.topic) { setFieldError("errCTopic", "Pilih salah satu topik."); valid = false; }
            if (data.message.length < 10) { setFieldError("errCMessage", "Pesan minimal 10 karakter agar bisa kami tindak lanjuti."); valid = false; }
            if (!valid) { showIslandToast("Periksa kembali isian yang bertanda merah.", "warning"); return; }

            const now = new Date();
            data.name = data.name.slice(0, 60);
            data.email = data.email.slice(0, 100);
            data.message = data.message.slice(0, 1000);
            data.time = formatDateTime(now);
            data.createdAt = now.getTime();
            data.read = false;

            const keepLocal = function () {
                const list = loadStorage(KEY, []);
                list.unshift(data);
                saveStorage(KEY, list);
                form.reset();
                refreshSent();
            };
            const submitBtn = form.querySelector("[type=submit]");
            if (submitBtn) submitBtn.disabled = true;

            // 1) Firebase → Kotak Masuk Admin   2) FormSubmit → email Gmail admin
            const jobs = [];
            if (fbReady) {
                const ref = fbDb.ref(DB_ROOT + "/messages").push();
                data.id = ref.key;
                jobs.push(ref.set(data).then(function () { return "db"; }));
            } else {
                data.id = "MSG-" + now.getTime();
            }
            jobs.push(sendContactEmail(data));

            Promise.allSettled(jobs).then(function (res) {
                const ok = res.filter(function (r) { return r.status === "fulfilled"; }).map(function (r) { return r.value; });
                res.forEach(function (r) { if (r.status === "rejected") console.warn("Pengiriman pesan gagal:", r.reason); });
                keepLocal();
                if (ok.indexOf("email") !== -1 || ok.indexOf("db") !== -1) {
                    Sfx.play("success");
                    showIslandToast("Pesan terkirim ke admin. Terima kasih, " + data.name + "!");
                } else if (ok.indexOf("activation") !== -1) {
                    showIslandToast("Formulir perlu diaktifkan sekali: admin cek Gmail dari FormSubmit.", "info", true);
                } else {
                    showIslandToast("Pesan gagal dikirim, tersimpan di browser ini. Cek koneksi internet.", "error");
                }
            }).then(function () { if (submitBtn) submitBtn.disabled = false; });
        });
    }

    // Kirim pesan kontak ke email admin lewat FormSubmit (tanpa server sendiri)
    function sendContactEmail(d) {
        if (!CONTACT_EMAIL_ENDPOINT) return Promise.reject(new Error("CONTACT_EMAIL_ENDPOINT kosong"));
        return fetch(CONTACT_EMAIL_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                _subject: "[ReizyySport] " + d.topic + " dari " + d.name,
                _template: "table",
                _captcha: "false",
                _replyto: d.email,
                Nama: d.name,
                email: d.email,
                Topik: d.topic,
                Pesan: d.message,
                Waktu: d.time
            })
        }).then(function (r) { return r.json(); }).then(function (j) {
            if (String(j.success) === "true") return "email";
            if (/activat/i.test(String(j.message || ""))) return "activation";
            throw new Error(j.message || "FormSubmit menolak pesan");
        });
    }

    /* ------------------------------------------------------------------------
       UPGRADE v5: EFEK, EVENT, PENGATURAN LENGKAP & EKSPOR EXCEL
       ------------------------------------------------------------------------ */
    function animateMoney(el, to) {
        if (!el) return;
        const from = Number(el.dataset.val) || 0;
        el.dataset.val = to;
        if (from === to) { el.textContent = formatRupiah(to); return; }
        const t0 = performance.now(), dur = 700;
        (function frame(now) {
            const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
            el.textContent = formatRupiah(Math.round(from + (to - from) * e));
            if (p < 1) requestAnimationFrame(frame);
        })(t0);
    }

    function setRow(id, show, label, value) {
        const row = document.getElementById(id);
        if (!row) return;
        row.hidden = !show;
        if (show) {
            row.querySelector("span").textContent = label;
            row.querySelector("strong").textContent = value;
        }
    }

    function updateEventBanner() {
        const b = document.getElementById("eventBanner");
        if (!b) return;
        const s = state.settings;
        const on = !!s.eventActive && Number(s.eventDiscount) > 0;
        b.hidden = !on;
        if (on) b.querySelector("span").textContent = (s.eventName || "Event") + " — diskon " + Number(s.eventDiscount) + "% otomatis di keranjang";
    }

    function initFx() {
        // Animasi masuk berurutan (stagger) lewat variabel --i, tanpa menyentuh render
        ["menuGrid", "pendingOrdersGrid", "historyTableBody", "reportTableBody", "adminCatalogTableBody", "cartItems"].forEach(function (id) {
            const el = document.getElementById(id);
            if (!el) return;
            // Item yang sudah tampil sebelumnya tidak diulang animasinya saat render ulang
            // (ubah qty, sinkron Firebase), jadi daftar tidak berkedip / patah-patah.
            let seen = null;
            const keyOf = function (c) {
                if (c.dataset && c.dataset.id) return c.dataset.id;
                const k = c.querySelector("td, h4, h3") || c.querySelector("small") || c;
                return k.textContent.trim().slice(0, 80);
            };
            const apply = function () {
                const kids = el.children, keys = [];
                for (let i = 0; i < kids.length; i++) keys.push(keyOf(kids[i]));
                const sameSet = !!seen && seen.join("|") === keys.join("|");
                let n = 0;
                for (let i = 0; i < kids.length; i++) {
                    const settle = !!seen && (id === "menuGrid" ? sameSet : seen.indexOf(keys[i]) !== -1);
                    kids[i].classList.toggle("fx-settled", settle);
                    if (!settle) { kids[i].style.setProperty("--i", Math.min(n, 18)); n++; }
                }
                seen = keys;
            };
            apply();
            new MutationObserver(apply).observe(el, { childList: true });
        });

        // Muncul saat di-scroll (Tentang, Bantuan)
        const targets = document.querySelectorAll(".bento-island-card, .faq-item, .developer-island-strip, .about-hero-island, .contact-grid .form-stack");
        if ("IntersectionObserver" in window && targets.length) {
            const io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
                });
            }, { threshold: 0.12 });
            targets.forEach(function (t, i) { t.classList.add("reveal"); t.style.transitionDelay = Math.min(i, 8) * 60 + "ms"; io.observe(t); });
        }

        // Efek riak pada tombol
        document.addEventListener("pointerdown", function (e) {
            const btn = e.target.closest && e.target.closest(".island-action-btn, .btn-dock-pay, .btn-dock-hold, .tbl-btn");
            if (!btn || btn.disabled) return;
            const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height) * 1.6;
            const dot = document.createElement("span");
            dot.className = "ripple";
            dot.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + (e.clientX - r.left - size / 2) + "px;top:" + (e.clientY - r.top - size / 2) + "px";
            btn.appendChild(dot);
            dot.addEventListener("animationend", function () { dot.remove(); });
        }, { passive: true });

        // Suara klik untuk kontrol ringan (aksi besar punya suara sendiri)
        document.addEventListener("click", function (e) {
            if (e.target.closest && e.target.closest(".cat-btn, .type-btn, .btn-quick, .tbl-btn, .island-circle-btn, .faq-q, .set-tab, .pay-option")) Sfx.play("click");
        });

        // Hemat tenaga: jeda semua animasi saat tab tidak terlihat
        document.addEventListener("visibilitychange", function () {
            document.body.classList.toggle("tab-hidden", document.hidden);
        });
    }

    const SETTING_FIELDS = {
        cfgStoreName: ["storeName", "text"], cfgCashierName: ["cashierName", "text"], cfgAddress: ["address", "text"], cfgPhone: ["phone", "text"],
        cfgTaxRate: ["taxRate", "num"], cfgServiceRate: ["serviceRate", "num"], cfgRounding: ["roundTo", "num"],
        cfgReceiptFooter: ["receiptFooter", "text"], cfgReceiptWidth: ["receiptWidth", "text"], cfgShowAddress: ["receiptShowAddress", "bool"], cfgAutoPrint: ["autoPrint", "bool"],
        cfgSfxOn: ["sfxOn", "bool"], cfgSfxVolume: ["sfxVolume", "num"], cfgQueueAlert: ["queueAlert", "bool"],
        cfgEventActive: ["eventActive", "bool"], cfgEventName: ["eventName", "text"], cfgEventDiscount: ["eventDiscount", "num"]
    };

    function fillSettingsForm() {
        Object.keys(SETTING_FIELDS).forEach(function (id) {
            const el = document.getElementById(id);
            if (!el) return;
            const def = SETTING_FIELDS[id], v = state.settings[def[0]];
            if (def[1] === "bool") el.checked = !!v; else el.value = v == null ? "" : v;
        });
        updateVolLabel();
        updateEventPreview();
    }

    function updateVolLabel() {
        const r = document.getElementById("cfgSfxVolume"), l = document.getElementById("sfxVolLabel");
        if (r && l) l.textContent = r.value + "%";
    }

    function updateEventPreview() {
        const badge = document.getElementById("eventStatusBadge");
        if (!badge) return;
        const on = document.getElementById("cfgEventActive").checked;
        const name = document.getElementById("cfgEventName").value.trim() || "Event";
        const disc = Number(document.getElementById("cfgEventDiscount").value) || 0;
        badge.className = "event-status " + (on && disc > 0 ? "is-on" : "is-off");
        badge.innerHTML = on && disc > 0
            ? '<i class="fa-solid fa-circle-check"></i> ' + escapeHtml(name) + " aktif — diskon " + disc + "%"
            : '<i class="fa-solid fa-circle-pause"></i> Tidak ada event aktif';
    }

    function saveSettingsFromUI() {
        if (!isAdminLoggedIn()) { showIslandToast("Akses ditolak. Silakan login sebagai Admin.", "error"); return; }
        const next = Object.assign({}, state.settings);
        Object.keys(SETTING_FIELDS).forEach(function (id) {
            const el = document.getElementById(id);
            if (!el) return;
            const def = SETTING_FIELDS[id];
            if (def[1] === "bool") next[def[0]] = el.checked;
            else if (def[1] === "num") next[def[0]] = Number(el.value) || 0;
            else next[def[0]] = el.value.trim();
        });
        if (!next.storeName || !next.cashierName) { showIslandToast("Nama toko dan nama admin wajib diisi.", "warning"); return; }
        next.taxRate = Math.min(50, Math.max(0, next.taxRate));
        next.serviceRate = Math.min(30, Math.max(0, next.serviceRate));
        next.eventDiscount = Math.min(90, Math.max(0, next.eventDiscount));
        next.sfxVolume = Math.min(100, Math.max(0, next.sfxVolume));
        if ([0, 100, 500, 1000].indexOf(next.roundTo) === -1) next.roundTo = 0;
        if (next.receiptWidth !== "58") next.receiptWidth = "80";
        state.settings = next;
        saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
        dbSet("settings", state.settings);
        fillSettingsForm();
        renderCart();
        updateEventBanner();
        Sfx.play("success");
        showIslandToast("Pengaturan berhasil disimpan!");
    }

    function monogram(name) {
        return String(name || "?").split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
    }

    function armConfirm(btn, fn) {
        if (btn.dataset.armed) { clearTimeout(Number(btn.dataset.armed)); delete btn.dataset.armed; btn.innerHTML = btn.dataset.label; fn(); return; }
        btn.dataset.label = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Klik lagi untuk konfirmasi';
        Sfx.play("warn");
        btn.dataset.armed = setTimeout(function () { delete btn.dataset.armed; btn.innerHTML = btn.dataset.label; }, 3000);
    }

    function bindSettingsHub() {
        const hub = document.querySelector(".settings-hub");
        if (!hub) return;
        hub.querySelectorAll(".set-tab").forEach(function (tab) {
            tab.addEventListener("click", function () {
                hub.querySelectorAll(".set-tab").forEach(function (t) { t.classList.toggle("active", t === tab); });
                hub.querySelectorAll(".set-panel").forEach(function (p) { p.classList.toggle("active", p.id === tab.dataset.panel); });
            });
        });
        hub.querySelectorAll("[data-save]").forEach(function (b) { b.addEventListener("click", saveSettingsFromUI); });

        const vol = document.getElementById("cfgSfxVolume"), on = document.getElementById("cfgSfxOn");
        if (vol) vol.addEventListener("input", function () { state.settings.sfxVolume = Number(vol.value); updateVolLabel(); });
        if (on) on.addEventListener("change", function () { state.settings.sfxOn = on.checked; if (on.checked) Sfx.play("toggle"); });
        const test = document.getElementById("btnTestSfx");
        if (test) test.addEventListener("click", function () { Sfx.play("success"); setTimeout(function () { Sfx.play("bell"); }, 450); });
        ["cfgEventActive", "cfgEventName", "cfgEventDiscount"].forEach(function (id) {
            const el = document.getElementById(id);
            if (el) el.addEventListener("input", updateEventPreview);
        });

        const backup = document.getElementById("btnBackupData");
        if (backup) backup.addEventListener("click", function () {
            const blob = new Blob([JSON.stringify({ app: "ReizyySport", exportedAt: new Date().toISOString(), products: state.products, orders: state.orders, settings: state.settings }, null, 2)], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "Backup_ReizyySport_" + new Date().toISOString().slice(0, 10) + ".json";
            a.click();
            URL.revokeObjectURL(a.href);
            Sfx.play("success");
            showIslandToast("Backup data berhasil diunduh.");
        });

        const file = document.getElementById("restoreFile");
        if (file) file.addEventListener("change", function () {
            const f = file.files && file.files[0];
            if (!f) return;
            const rd = new FileReader();
            rd.onload = function () {
                try {
                    const d = JSON.parse(rd.result);
                    const prods = cleanProducts(d.products), ords = cleanOrders(d.orders);
                    if (prods.length) { state.products = prods; saveStorage(STORAGE_KEYS.PRODUCTS, prods); prods.forEach(function (p) { dbSet("products/" + p.id, p); }); }
                    if (ords.length) { state.orders = ords.sort(byNewest); saveStorage(STORAGE_KEYS.ORDERS, state.orders); ords.forEach(function (o) { dbSet("orders/" + o.id, o); }); }
                    if (d.settings && typeof d.settings === "object") { state.settings = Object.assign({}, DEFAULT_SETTINGS, d.settings); saveStorage(STORAGE_KEYS.SETTINGS, state.settings); dbSet("settings", state.settings); }
                    fillSettingsForm(); renderCatalog(); renderAdminCatalogTable(); renderHistoryAndReports(); renderCart(); updateEventBanner();
                    Sfx.play("success");
                    showIslandToast("Data berhasil dipulihkan dari backup.");
                } catch (err) { showIslandToast("File backup tidak valid.", "error"); }
                file.value = "";
            };
            rd.readAsText(f);
        });

        const clearOrders = document.getElementById("btnClearOrders");
        if (clearOrders) clearOrders.addEventListener("click", function () {
            armConfirm(clearOrders, function () {
                state.orders = [];
                localStorage.removeItem(STORAGE_KEYS.ORDERS);
                dbRemove("orders");
                renderHistoryAndReports();
                Sfx.play("remove");
                showIslandToast("Riwayat transaksi dikosongkan.");
            });
        });
        const resetSet = document.getElementById("btnResetSettings");
        if (resetSet) resetSet.addEventListener("click", function () {
            armConfirm(resetSet, function () {
                state.settings = cloneData(DEFAULT_SETTINGS);
                saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
                dbSet("settings", state.settings);
                fillSettingsForm(); renderCart(); updateEventBanner();
                showIslandToast("Pengaturan dikembalikan ke bawaan.");
            });
        });
        const resetCat = document.getElementById("btnResetCatalog");
        if (resetCat) resetCat.addEventListener("click", function () {
            armConfirm(resetCat, function () {
                state.products = cloneData(DEFAULT_PRODUCTS);
                saveStorage(STORAGE_KEYS.PRODUCTS, state.products);
                dbRemove("products");
                state.products.forEach(function (p) { dbSet("products/" + p.id, p); });
                renderCatalog(); renderAdminCatalogTable();
                showIslandToast("Katalog dikembalikan ke produk awal.");
            });
        });
    }

    /* ------------------------------------------------------------------------
       EKSPOR LAPORAN: EXCEL BERWARNA (.xlsx) + CSV LENGKAP
       ------------------------------------------------------------------------ */
    function orderRows() {
        return state.orders.slice().sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });
    }

    function downloadBlob(blob, name) {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = name;
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }

    function exportSalesToCSV() {
        if (!state.orders.length) { showIslandToast("Belum ada data transaksi untuk diekspor.", "warning"); return; }
        const q = function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; };
        let csv = "\uFEFF" + ["ID Transaksi", "Waktu", "Pelanggan", "Tipe", "Kasir", "Jumlah Item", "Subtotal", "Diskon", "Pajak", "Biaya Layanan", "Pembulatan", "Total Bayar", "Metode", "Dibayar", "Kembalian", "Daftar Item"].join(",") + "\r\n";
        orderRows().forEach(function (o) {
            const qty = o.items.reduce(function (n, it) { return n + it.qty; }, 0);
            const list = o.items.map(function (it) { return it.name + " x" + it.qty; }).join("; ");
            csv += [q(o.id), q(o.time), q(o.customer), q(o.orderType), q(o.cashier), qty, o.subtotal, o.discount || 0, o.tax, o.service || 0, o.rounding || 0, o.grandTotal, q(o.method === "Cash" ? "Tunai" : o.method), o.paid, o.change, q(list)].join(",") + "\r\n";
        });
        downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8;" }), "Laporan_Penjualan_ReizyySport.csv");
        Sfx.play("success");
        showIslandToast("Laporan CSV berhasil diunduh.");
    }


    /* Tabel berwarna (.xls berbasis HTML): terbuka di Excel dengan warna, lebar kolom, dan format Rupiah, tanpa library */
    function exportSalesToStyledTable() {
        if (!state.orders.length) { showIslandToast("Belum ada data transaksi untuk diekspor.", "warning"); return; }
        const orders = orderRows();
        const esc = escapeHtml;
        const rp = '"Rp" #,##0';
        const th = "background:#E8441C;color:#FFFFFF;font-weight:bold;text-align:center;vertical-align:middle;height:30px;border:1px solid #B83313;";
        const td = function (i, extra) { return "border:1px solid #D9DCE8;vertical-align:middle;" + (i % 2 ? "background:#F6F7FB;" : "background:#FFFFFF;") + (extra || ""); };
        const num = function (v, i, bold) { return "<td style='" + td(i, "text-align:right;mso-number-format:\"" + rp.replace(/"/g, "&quot;") + "\";" + (bold ? "font-weight:bold;" : "")) + "'>" + (Number(v) || 0) + "</td>"; };
        const tag = function (txt, bg, fg) { return "<td style='background:" + bg + ";color:" + fg + ";font-weight:bold;text-align:center;border:1px solid #D9DCE8;'>" + esc(txt) + "</td>"; };
        const typeTag = function (t) { return t === "Member" ? tag(t, "#EDE4FF", "#5B34B5") : t === "Tim" ? tag(t, "#FFF1D6", "#9A6200") : tag(t, "#EDEFF5", "#4A5070"); };
        const methodTag = function (m) { return m === "Cash" ? tag("Tunai", "#D6F5E9", "#0E7A5A") : tag(m, "#DCEBFF", "#1D5FC4"); };
        const cols = [6, 18, 22, 22, 12, 18, 10, 16, 14, 14, 15, 13, 17, 12, 16, 16, 46];
        const heads = ["No", "ID Transaksi", "Waktu", "Pelanggan", "Tipe", "Kasir", "Jml Item", "Subtotal", "Diskon", "Pajak", "Biaya Layanan", "Pembulatan", "Total Bayar", "Metode", "Dibayar", "Kembalian", "Daftar Item"];
        const sum = function (k) { return orders.reduce(function (n, o) { return n + (Number(o[k]) || 0); }, 0); };
        const totalRev = sum("grandTotal"), totalQty = orders.reduce(function (n, o) { return n + o.items.reduce(function (m, it) { return m + it.qty; }, 0); }, 0);
        let h = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:x='urn:schemas-microsoft-com:office:excel'><head><meta charset='UTF-8'><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Laporan Penjualan</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body>";
        h += "<table style='border-collapse:collapse;font-family:Calibri,Arial;font-size:11pt;'>" + cols.map(function (w) { return "<col width='" + (w * 7) + "'>"; }).join("");
        h += "<tr><td colspan='17' style='background:#12142A;color:#FFFFFF;font-size:20pt;font-weight:bold;height:46px;vertical-align:middle;'>&nbsp;LAPORAN PENJUALAN — " + esc(String(state.settings.storeName).toUpperCase()) + "</td></tr>";
        h += "<tr><td colspan='17' style='background:#FFE9E2;color:#12142A;height:24px;'>&nbsp;Dicetak: " + esc(new Date().toLocaleString("id-ID")) + " &nbsp;|&nbsp; Transaksi: " + orders.length + " &nbsp;|&nbsp; Item terjual: " + totalQty + " &nbsp;|&nbsp; Omzet: " + esc(formatRupiah(totalRev)) + "</td></tr>";
        h += "<tr><td colspan='17' style='height:8px;'></td></tr>";
        h += "<tr>" + heads.map(function (x) { return "<td style='" + th + "'>" + x + "</td>"; }).join("") + "</tr>";
        orders.forEach(function (o, i) {
            const qty = o.items.reduce(function (n, it) { return n + it.qty; }, 0);
            const list = o.items.map(function (it) { return it.name + " x" + it.qty; }).join(", ");
            h += "<tr>" +
                "<td style='" + td(i, "text-align:center;") + "'>" + (i + 1) + "</td>" +
                "<td style='" + td(i, "font-weight:bold;") + "'>" + esc(o.id) + "</td>" +
                "<td style='" + td(i) + "'>" + esc(o.time) + "</td>" +
                "<td style='" + td(i) + "'>" + esc(o.customer) + "</td>" + typeTag(o.orderType) +
                "<td style='" + td(i) + "'>" + esc(o.cashier) + "</td>" +
                "<td style='" + td(i, "text-align:center;") + "'>" + qty + "</td>" +
                num(o.subtotal, i) + num(o.discount, i) + num(o.tax, i) + num(o.service, i) + num(o.rounding, i) + num(o.grandTotal, i, true) +
                methodTag(o.method) + num(o.paid, i) + num(o.change, i) +
                "<td style='" + td(i) + "'>" + esc(list) + "</td></tr>";
        });
        const tot = "background:#12142A;color:#FFFFFF;font-weight:bold;height:28px;border:1px solid #12142A;text-align:right;mso-number-format:\"" + rp.replace(/"/g, "&quot;") + "\";";
        h += "<tr><td style='" + tot + "'></td><td colspan='5' style='" + tot + "text-align:left;'>TOTAL</td><td style='" + tot + "text-align:center;'>" + totalQty + "</td>" +
            ["subtotal", "discount", "tax", "service", "rounding", "grandTotal"].map(function (k) { return "<td style='" + tot + "'>" + sum(k) + "</td>"; }).join("") +
            "<td style='" + tot + "'></td><td style='" + tot + "'>" + sum("paid") + "</td><td style='" + tot + "'>" + sum("change") + "</td><td style='" + tot + "'></td></tr>";
        h += "</table></body></html>";
        downloadBlob(new Blob(["\uFEFF" + h], { type: "application/vnd.ms-excel;charset=utf-8" }), "Laporan_Tabel_ReizyySport_" + new Date().toISOString().slice(0, 10) + ".xls");
        Sfx.play("success");
        showIslandToast("Tabel berwarna diunduh. Jika Excel menampilkan peringatan format, pilih Yes/Buka.");
    }

    function exportSalesToExcel() {
        if (!state.orders.length) { showIslandToast("Belum ada data transaksi untuk diekspor.", "warning"); return; }
        if (typeof ExcelJS === "undefined") {
            showIslandToast("Menyiapkan library Excel…", "info");
            const sc = document.createElement("script");
            sc.src = "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js";
            sc.onload = exportSalesToExcel;
            sc.onerror = function () { showIslandToast("Library Excel gagal dimuat (cek koneksi internet). Coba lagi.", "error"); };
            document.head.appendChild(sc);
            return;
        }

        const C = { brand: "FFE8441C", dark: "FF12142A", white: "FFFFFFFF", zebra: "FFF6F7FB", line: "FFD9DCE8", soft: "FFFFE9E2" };
        const IDR = '"Rp" #,##0', DT = "dd mmm yyyy, hh:mm";
        const thin = { style: "thin", color: { argb: C.line } }, border = { top: thin, left: thin, bottom: thin, right: thin };
        const fill = function (argb) { return { type: "pattern", pattern: "solid", fgColor: { argb: argb } }; };
        const wb = new ExcelJS.Workbook();
        wb.creator = state.settings.storeName; wb.created = new Date();
        const orders = orderRows();

        function head(row) {
            row.height = 28;
            row.eachCell(function (c) { c.font = { bold: true, color: { argb: C.white }, size: 11 }; c.fill = fill(C.brand); c.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; c.border = border; });
        }
        function body(row, i) {
            row.eachCell({ includeEmpty: true }, function (c) { c.border = border; c.alignment = Object.assign({ vertical: "middle" }, c.alignment || {}); if (i % 2 === 1) c.fill = fill(C.zebra); });
        }
        function badge(cell, bg, fg) { cell.fill = fill(bg); cell.font = { bold: true, color: { argb: fg } }; cell.alignment = { horizontal: "center", vertical: "middle" }; }
        const methodTag = function (c, m) { if (m === "Cash") badge(c, "FFD6F5E9", "FF0E7A5A"); else badge(c, "FFDCEBFF", "FF1D5FC4"); };
        const typeTag = function (c, t) { badge(c, t === "Member" ? "FFEDE4FF" : t === "Tim" ? "FFFFF1D6" : "FFEDEFF5", t === "Member" ? "FF5B34B5" : t === "Tim" ? "FF9A6200" : "FF4A5070"); };

        // ---------- Sheet 1: Ringkasan ----------
        const s1 = wb.addWorksheet("Ringkasan", { views: [{ showGridLines: false }] });
        s1.columns = [{ width: 32 }, { width: 22 }, { width: 22 }, { width: 22 }];
        s1.mergeCells("A1:D1");
        s1.getCell("A1").value = "LAPORAN PENJUALAN — " + String(state.settings.storeName).toUpperCase();
        s1.getCell("A1").font = { bold: true, size: 18, color: { argb: C.white } };
        s1.getCell("A1").fill = fill(C.brand);
        s1.getCell("A1").alignment = { vertical: "middle", horizontal: "left", indent: 1 };
        s1.getRow(1).height = 40;
        const info = [["Alamat", state.settings.address || "-"], ["Dicetak", new Date().toLocaleString("id-ID")], ["Dicetak oleh", state.adminSession ? state.adminSession.name : "-"], ["Periode", (orders[0].time || "-") + "  s/d  " + (orders[orders.length - 1].time || "-")]];
        info.forEach(function (r, i) {
            const row = s1.getRow(3 + i);
            row.getCell(1).value = r[0]; row.getCell(1).font = { bold: true, color: { argb: C.dark } };
            s1.mergeCells(3 + i, 2, 3 + i, 4); row.getCell(2).value = r[1];
        });
        const totalRev = orders.reduce(function (n, o) { return n + o.grandTotal; }, 0);
        const totalQty = orders.reduce(function (n, o) { return n + o.items.reduce(function (m, it) { return m + it.qty; }, 0); }, 0);
        const sum = function (k) { return orders.reduce(function (n, o) { return n + (Number(o[k]) || 0); }, 0); };
        let r0 = 8;
        s1.getRow(r0).values = ["Indikator", "Nilai"];
        head(s1.getRow(r0));
        [["Total omzet", totalRev, IDR], ["Jumlah transaksi", orders.length, "#,##0"], ["Total item terjual", totalQty, "#,##0"], ["Rata-rata per transaksi", Math.round(totalRev / orders.length), IDR], ["Total diskon", sum("discount"), IDR], ["Total pajak", sum("tax"), IDR], ["Total biaya layanan", sum("service"), IDR]].forEach(function (k, i) {
            const row = s1.getRow(r0 + 1 + i); row.values = [k[0], k[1]];
            row.getCell(2).numFmt = k[2]; row.getCell(2).font = { bold: true, color: { argb: C.brand } }; row.getCell(2).alignment = { horizontal: "right" };
            body(row, i);
        });
        r0 += 10;
        s1.getRow(r0).values = ["Metode pembayaran", "Transaksi", "Total"];
        head(s1.getRow(r0));
        ["Cash", "QRIS"].forEach(function (m, i) {
            const list = orders.filter(function (o) { return o.method === m; });
            const row = s1.getRow(r0 + 1 + i); row.values = [m === "Cash" ? "Tunai" : "QRIS", list.length, list.reduce(function (n, o) { return n + o.grandTotal; }, 0)];
            row.getCell(3).numFmt = IDR; body(row, i); methodTag(row.getCell(1), m);
        });
        r0 += 4;
        s1.getRow(r0).values = ["Tipe pelanggan", "Transaksi", "Total"];
        head(s1.getRow(r0));
        ["Umum", "Member", "Tim"].forEach(function (t, i) {
            const list = orders.filter(function (o) { return o.orderType === t; });
            const row = s1.getRow(r0 + 1 + i); row.values = [t, list.length, list.reduce(function (n, o) { return n + o.grandTotal; }, 0)];
            row.getCell(3).numFmt = IDR; body(row, i); typeTag(row.getCell(1), t);
        });

        // ---------- Sheet 2: Transaksi ----------
        const s2 = wb.addWorksheet("Transaksi", { views: [{ state: "frozen", ySplit: 1, xSplit: 2 }] });
        s2.columns = [
            { header: "No", width: 6 }, { header: "ID Transaksi", width: 18 }, { header: "Tanggal & Waktu", width: 21 }, { header: "Pelanggan", width: 22 },
            { header: "Tipe", width: 12 }, { header: "Kasir", width: 18 }, { header: "Jml Item", width: 10 }, { header: "Subtotal", width: 15 },
            { header: "Diskon", width: 14 }, { header: "Pajak", width: 14 }, { header: "Biaya Layanan", width: 15 }, { header: "Pembulatan", width: 13 },
            { header: "Total Bayar", width: 16 }, { header: "Metode", width: 12 }, { header: "Dibayar", width: 15 }, { header: "Kembalian", width: 15 }
        ];
        head(s2.getRow(1));
        orders.forEach(function (o, i) {
            const when = o.createdAt ? new Date(o.createdAt) : o.time;
            const row = s2.addRow([i + 1, o.id, when, o.customer, o.orderType, o.cashier, o.items.reduce(function (n, it) { return n + it.qty; }, 0), o.subtotal, o.discount || 0, o.tax, o.service || 0, o.rounding || 0, o.grandTotal, o.method === "Cash" ? "Tunai" : o.method, o.paid, o.change]);
            body(row, i);
            row.getCell(3).numFmt = DT;
            [8, 9, 10, 11, 12, 13, 15, 16].forEach(function (c) { row.getCell(c).numFmt = IDR; });
            row.getCell(13).font = { bold: true }; row.getCell(1).alignment = { horizontal: "center" }; row.getCell(7).alignment = { horizontal: "center" };
            typeTag(row.getCell(5), o.orderType); methodTag(row.getCell(14), o.method);
        });
        const last = orders.length + 1, tot = s2.addRow(["", "TOTAL"]);
        [7, 8, 9, 10, 11, 12, 13, 15, 16].forEach(function (c) {
            const L = s2.getColumn(c).letter;
            tot.getCell(c).value = { formula: "SUM(" + L + "2:" + L + last + ")" };
            if (c !== 7) tot.getCell(c).numFmt = IDR;
        });
        tot.height = 26;
        tot.eachCell({ includeEmpty: true }, function (c) { c.font = { bold: true, color: { argb: C.white } }; c.fill = fill(C.dark); c.border = border; c.alignment = { vertical: "middle", horizontal: c.col === 2 ? "left" : "right" }; });
        s2.autoFilter = { from: "A1", to: "P1" };

        // ---------- Sheet 3: Detail Item ----------
        const s3 = wb.addWorksheet("Detail Item", { views: [{ state: "frozen", ySplit: 1 }] });
        s3.columns = [
            { header: "No", width: 6 }, { header: "ID Transaksi", width: 18 }, { header: "Tanggal & Waktu", width: 21 }, { header: "Pelanggan", width: 22 }, { header: "Tipe", width: 12 },
            { header: "Produk", width: 40 }, { header: "Kategori", width: 14 }, { header: "Qty", width: 8 }, { header: "Harga Satuan", width: 16 }, { header: "Subtotal Item", width: 16 }, { header: "Metode", width: 12 }
        ];
        head(s3.getRow(1));
        let n = 0;
        orders.forEach(function (o) {
            o.items.forEach(function (it) {
                n++;
                const row = s3.addRow([n, o.id, o.createdAt ? new Date(o.createdAt) : o.time, o.customer, o.orderType, it.name, it.category, it.qty, it.price, it.price * it.qty, o.method === "Cash" ? "Tunai" : o.method]);
                body(row, n - 1);
                row.getCell(3).numFmt = DT; row.getCell(9).numFmt = IDR; row.getCell(10).numFmt = IDR; row.getCell(10).font = { bold: true };
                row.getCell(1).alignment = { horizontal: "center" }; row.getCell(8).alignment = { horizontal: "center" };
                typeTag(row.getCell(5), o.orderType); methodTag(row.getCell(11), o.method);
            });
        });
        s3.autoFilter = { from: "A1", to: "K1" };

        // ---------- Sheet 4: Produk Terlaris ----------
        const map = {};
        orders.forEach(function (o) { o.items.forEach(function (it) {
            const k = it.name; if (!map[k]) map[k] = { name: k, category: it.category, qty: 0, rev: 0 };
            map[k].qty += it.qty; map[k].rev += it.price * it.qty;
        }); });
        const top = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.qty - a.qty; });
        const s4 = wb.addWorksheet("Produk Terlaris", { views: [{ state: "frozen", ySplit: 1 }] });
        s4.columns = [{ header: "Peringkat", width: 11 }, { header: "Produk", width: 42 }, { header: "Kategori", width: 14 }, { header: "Terjual", width: 11 }, { header: "Pendapatan", width: 18 }, { header: "Kontribusi", width: 13 }];
        head(s4.getRow(1));
        top.forEach(function (p, i) {
            const row = s4.addRow([i + 1, p.name, p.category, p.qty, p.rev, { formula: "E" + (i + 2) + "/SUM($E$2:$E$" + (top.length + 1) + ")" }]);
            body(row, i); row.getCell(5).numFmt = IDR; row.getCell(6).numFmt = "0.0%";
            row.getCell(1).alignment = { horizontal: "center" }; row.getCell(4).alignment = { horizontal: "center" };
            if (i < 3) badge(row.getCell(1), ["FFFFE08A", "FFE3E6EE", "FFF6D2B3"][i], C.dark);
        });

        wb.xlsx.writeBuffer().then(function (buf) {
            downloadBlob(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "Laporan_Penjualan_ReizyySport_" + new Date().toISOString().slice(0, 10) + ".xlsx");
            Sfx.play("success");
            showIslandToast("Laporan Excel berwarna berhasil diunduh (4 sheet).");
        }).catch(function (err) { console.error(err); showIslandToast("Gagal membuat file Excel.", "error"); });
    }

    /* ------------------------------------------------------------------------
       13. INISIALISASI SAAT HALAMAN DIMUAT
       ------------------------------------------------------------------------ */
    document.addEventListener("DOMContentLoaded", function () {
        // Setiap langkah dijalankan terpisah: satu error tidak lagi mematikan sisa aplikasi
        function safe(fn) {
            try { fn(); } catch (err) { console.error("ReizyySport init:", fn.name || "langkah", err); }
        }

        safe(initTheme);
        safe(startLiveClock);
        safe(bindLogoutButton);
        safe(applyAccessRoleUI);
        safe(initAdminAuthPage);
        safe(initContactPage);
        safe(initFx);

        if (document.getElementById("menuGrid")) {
            safe(initMainPosListeners);
            safe(initAdminCrudAndSettings);
            safe(renderCatalog);
            safe(renderCart);
            safe(renderPendingOrders);
            safe(renderHistoryAndReports);
            safe(renderAdminCatalogTable);
            safe(updateEventBanner);
            safe(renderInbox);
            if (fbReady) safe(startFirebaseSync);
        }
    });
})();