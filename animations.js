/* Scroll reveal animations - replay every time */
(function () {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var items = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (!items.length) return;

    // small stagger between neighbouring cards (max 4 steps)
    items.forEach(function (el) {
        var idx = 0, sib = el.previousElementSibling;
        while (sib) {
            if (sib.matches('.reveal-up, .reveal-left, .reveal-right')) idx++;
            sib = sib.previousElementSibling;
        }
        el.style.setProperty('--rv-d', (Math.min(idx, 4) * 0.12) + 's');
    });

    document.documentElement.classList.add('js-reveal');

    // add class when the element comes into view
    var ioIn = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) e.target.classList.add('visible');
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    // remove class only when the element has completely left the screen (so it replays later)
    var ioOut = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) e.target.classList.remove('visible');
        });
    }, { threshold: 0 });

    items.forEach(function (el) {
        ioIn.observe(el);
        ioOut.observe(el);
    });
})();