'use strict';

(function () {
    // 1. Data dinâmica na barra superior (ex.: "07/12/2026")
    const dateEl = document.getElementById('offerTodayDate');
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString('pt-BR');
    }

    // 2. Preserva parâmetros UTM / epik da URL ao navegar do index.html para upgrade.html
    const currentSearch = window.location.search;
    if (currentSearch && currentSearch.length > 1) {
        document.querySelectorAll('a[data-preserve-params="true"]').forEach((link) => {
            try {
                const targetUrl = new URL(link.getAttribute('href'), window.location.href);
                const incoming = new URLSearchParams(currentSearch);
                incoming.forEach((val, key) => {
                    if (!targetUrl.searchParams.has(key)) {
                        targetUrl.searchParams.set(key, val);
                    }
                });
                link.setAttribute('href', targetUrl.pathname + targetUrl.search + targetUrl.hash);
            } catch (_) {
                // ignora URLs inválidas
            }
        });
    }

    // 3. FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            if (!item) return;
            const willOpen = !item.classList.contains('is-open');
            document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
                openItem.classList.remove('is-open');
                const openBtn = openItem.querySelector('.faq-question');
                if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('is-open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 4. Lightbox da galeria de moldes
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    if (lightbox && lightboxImg) {
        document.querySelectorAll('.gallery-item img').forEach((img) => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt || 'Exemplo de molde natalino';
                lightbox.classList.add('is-open');
            });
        });

        lightbox.addEventListener('click', (ev) => {
            if (ev.target === lightbox || ev.target.closest('.modal-close')) {
                lightbox.classList.remove('is-open');
            }
        });
    }

    // 5. Modais legais (Política de Privacidade e Termos de Uso)
    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const id = trigger.getAttribute('data-open-modal');
            const modal = id ? document.getElementById(id) : null;
            if (modal) modal.classList.add('is-open');
        });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
        backdrop.addEventListener('click', (ev) => {
            if (ev.target === backdrop || ev.target.closest('.modal-close')) {
                backdrop.classList.remove('is-open');
            }
        });
    });

    document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
        }
    });

    // 6. Sticky CTA no mobile (aparece ao rolar após o hero e some na seção #comprar)
    const stickyBar = document.getElementById('stickyMobileCta');
    const pricingSection = document.getElementById('comprar');
    if (stickyBar && pricingSection) {
        const updateSticky = () => {
            if (window.innerWidth > 768) {
                stickyBar.classList.remove('is-visible');
                document.body.classList.remove('has-sticky');
                return;
            }
            const scrollY = window.scrollY || window.pageYOffset;
            const rect = pricingSection.getBoundingClientRect();
            const inPricing = rect.top < window.innerHeight && rect.bottom > 80;
            const show = scrollY > 480 && !inPricing;
            stickyBar.classList.toggle('is-visible', show);
            document.body.classList.toggle('has-sticky', show);
        };
        window.addEventListener('scroll', updateSticky, { passive: true });
        window.addEventListener('resize', updateSticky);
        updateSticky();
    }

    // 7. Contador de sessão na página de Upgrade (10 minutos)
    const timerEl = document.getElementById('upgradeCountdown');
    if (timerEl) {
        const storageKey = '_an_upgrade_exp';
        let expiresAt = parseInt(sessionStorage.getItem(storageKey) || '0', 10);
        const nowMs = Date.now();
        if (!expiresAt || expiresAt <= nowMs) {
            expiresAt = nowMs + 10 * 60 * 1000;
            sessionStorage.setItem(storageKey, String(expiresAt));
        }

        const tick = () => {
            const diffSec = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
            const min = String(Math.floor(diffSec / 60)).padStart(2, '0');
            const sec = String(diffSec % 60).padStart(2, '0');
            timerEl.textContent = min + ':' + sec;
        };
        tick();
        setInterval(tick, 1000);
    }
})();
