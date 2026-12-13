/* Bandeau cookies Aligner Conseil : Google Analytics chargé uniquement après accord. */
(function () {
    var GA_ID = 'G-4BNXKRW0EB'; // Identifiant de mesure GA4 (G-XXXXXXXXXX). Vide = aucun suivi, aucun bandeau.
    var CLE = 'ac-consentement';
    var DUREE = 395 * 24 * 3600 * 1000; // 13 mois

    function lire() {
        try {
            var v = JSON.parse(localStorage.getItem(CLE) || 'null');
            if (v && Date.now() - v.date < DUREE) return v.choix;
        } catch (e) {}
        return null;
    }
    function ecrire(choix) {
        try { localStorage.setItem(CLE, JSON.stringify({ choix: choix, date: Date.now() })); } catch (e) {}
    }
    function chargerGA() {
        if (!GA_ID || window.__gaCharge) return;
        window.__gaCharge = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag('js', new Date());
        gtag('config', GA_ID, { anonymize_ip: true });
    }
    function bandeau() {
        if (document.getElementById('bandeau-cookies')) return;
        var b = document.createElement('div');
        b.id = 'bandeau-cookies';
        b.setAttribute('role', 'dialog');
        b.setAttribute('aria-label', 'Gestion des cookies');
        b.innerHTML = '<p>Avec votre accord, j’utilise Google Analytics pour savoir comment le site est consulté et l’améliorer. Aucun cookie publicitaire. <a href="confidentialite.html">En savoir plus</a></p>' +
            '<div class="bandeau-boutons"><button type="button" class="btn btn-secondary" data-choix="refuse">Refuser</button>' +
            '<button type="button" class="btn" data-choix="accepte">Accepter</button></div>';
        document.body.appendChild(b);
        b.addEventListener('click', function (e) {
            var c = e.target.getAttribute('data-choix');
            if (!c) return;
            ecrire(c);
            b.remove();
            if (c === 'accepte') chargerGA();
        });
    }
    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-gerer-cookies]')) {
            e.preventDefault();
            if (!GA_ID) { alertePasDeCookies(); return; }
            bandeau();
        }
    });
    function alertePasDeCookies() {
        var b = document.getElementById('bandeau-cookies');
        if (b) return;
        b = document.createElement('div');
        b.id = 'bandeau-cookies';
        b.innerHTML = '<p>Ce site n’utilise actuellement aucun cookie de suivi.</p><div class="bandeau-boutons"><button type="button" class="btn">Fermer</button></div>';
        document.body.appendChild(b);
        b.querySelector('button').addEventListener('click', function () { b.remove(); });
    }

    /* Suivi des actions clés (uniquement si Analytics a été accepté) */
    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href]');
        if (!a || !window.__gaCharge || typeof window.gtag !== 'function') return;
        var href = a.getAttribute('href') || '';
        var nom = null;
        if (href.indexOf('calendar.google.com') !== -1 || href.indexOf('echange-decouverte') !== -1) nom = 'reservation_decouverte';
        else if (href.indexOf('cal.com/adeline-aligner-conseil') !== -1) nom = 'reservation_seance';
        else if (href.indexOf('mailto:') === 0) nom = 'contact_email';
        else if (href.indexOf('tel:') === 0) nom = 'contact_telephone';
        if (!nom) return;
        gtag('event', nom, {
            texte_lien: (a.textContent || '').trim().slice(0, 80),
            page: location.pathname,
            transport_type: 'beacon'
        });
    });

    if (!GA_ID) return;
    var choix = lire();
    if (choix === 'accepte') chargerGA();
    else if (choix === null) bandeau();
})();
