// Vorlage für die Geschenkseiten. Alles Seitenspezifische steht in window.GESCHENK auf der jeweiligen Seite.
(function () {
    var config = window.GESCHENK;
    var main = document.getElementById('gift');

    // Heutiges Datum in Berlin als JJJJ-MM-TT, damit es sich als Text mit "expires" vergleichen lässt.
    function todayInBerlin() {
        var parts = {};
        new Intl.DateTimeFormat('en-US', {
            timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
        }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
        return parts.year + '-' + parts.month + '-' + parts.day;
    }

    function isExpired() {
        return todayInBerlin() >= config.expires;
    }

    function leave() {
        main.textContent = '';
        location.replace('https://triplet.me/');
    }

    function bytes(base64) {
        return Uint8Array.from(atob(base64), function (c) { return c.charCodeAt(0); });
    }

    // Entschlüsselt den Inhalt mit dem eingegebenen Wort. Schlägt bei einem falschen Wort fehl.
    async function unlock(word) {
        var raw = new TextEncoder().encode(word.trim().toLowerCase());
        var base = await crypto.subtle.importKey('raw', raw, 'PBKDF2', false, ['deriveKey']);
        var key = await crypto.subtle.deriveKey(
            { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(config.salt), iterations: 600000 },
            base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(config.iv) }, key, bytes(config.data));
        return JSON.parse(new TextDecoder().decode(plain));
    }

    function add(parent, tag, text, className) {
        var el = document.createElement(tag);
        if (text) el.textContent = text;
        if (className) el.className = className;
        parent.appendChild(el);
        return el;
    }

    function snow() {
        var layer = add(document.body, 'div', '', 'gift-snow');
        layer.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < 14; i++) {
            var flake = add(layer, 'span', '❄');
            flake.style.left = (i * 7 + Math.random() * 5) + '%';
            flake.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
            flake.style.animationDelay = (Math.random() * 4) + 's';
        }
    }

    function showGift(gift) {
        main.textContent = '';
        var card = add(main, 'div', '', 'gift-card gift-open');
        var heading = add(card, 'h1', gift.heading);
        add(card, 'p', gift.text);
        if (gift.link) {
            add(card, 'a', gift.link.label, 'btn').href = gift.link.url;
        }
        heading.tabIndex = -1;
        heading.focus();
        snow();
    }

    function showLocked() {
        main.textContent = '';
        var card = add(main, 'div', '', 'gift-card');
        add(card, 'h1', 'Hier wartet etwas auf Dich');
        add(card, 'p', 'Löse das Rätsel auf Deinem Blatt und gib hier das Lösungswort ein.');

        var form = add(card, 'form');
        form.noValidate = true;
        add(form, 'label', 'Lösungswort').htmlFor = 'gift-word';

        var input = add(form, 'input');
        input.id = 'gift-word';
        input.type = 'text';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.setAttribute('autocapitalize', 'none');
        input.setAttribute('autocorrect', 'off');
        input.setAttribute('enterkeyhint', 'go');
        input.setAttribute('aria-describedby', 'gift-error');

        var error = add(form, 'p', '', 'gift-error');
        error.id = 'gift-error';
        error.setAttribute('role', 'alert');

        add(form, 'button', 'Öffnen', 'btn').type = 'submit';

        var busy = false;
        form.addEventListener('submit', async function (event) {
            event.preventDefault();
            if (busy) return;
            if (isExpired()) {
                leave();
                return;
            }
            busy = true;
            error.textContent = '';
            var gift = null;
            try { gift = await unlock(input.value); } catch (e) {}
            busy = false;
            if (gift) {
                showGift(gift);
            } else {
                error.textContent = 'Das war’s noch nicht. Probier’s nochmal.';
                input.setAttribute('aria-invalid', 'true');
                input.focus();
            }
        });
    }

    if (isExpired()) {
        leave();
    } else {
        showLocked();
    }

    // Zurück-Taste: Browser können die entsperrte Seite aus dem Speicher holen, dann neu sperren.
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) location.reload();
    });
})();
