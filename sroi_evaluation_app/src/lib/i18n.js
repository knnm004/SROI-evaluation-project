/**
 * TH / EN switch for the public pages (landing, sign-in, about, about us).
 *
 * The page carries both wordings and `<html lang>` picks one (.only-th / .only-en in
 * style.css), so switching never re-renders anything. Attributes that CSS cannot swap
 * (aria-label, alt, placeholder) declare their English in data-en-*. Scripts that need
 * a plain string use t() and listen for `langchange`.
 */
const KEY = 'triple-s-lang';
const ATTRIBUTES = ['aria-label', 'alt', 'placeholder'];

export const isEnglish = () => document.documentElement.lang === 'en';
export const t = (th, en) => (isEnglish() ? en : th);

/** Both wordings as two spans, for text built in script. */
export function bi(th, en) {
    const fragment = document.createDocumentFragment();
    [['only-th', th], ['only-en', en]].forEach(([className, text]) => {
        const span = document.createElement('span');
        span.className = className;
        span.textContent = text;
        fragment.append(span);
    });
    return fragment;
}

function stored() {
    try { return window.localStorage.getItem(KEY); } catch { return null; }
}

function remember(lang) {
    try { window.localStorage.setItem(KEY, lang); } catch { /* private mode */ }
}

function apply(lang) {
    document.documentElement.lang = lang;
    ATTRIBUTES.forEach(name => {
        document.querySelectorAll(`[data-en-${name}]`).forEach(node => {
            const thai = `data-th-${name}`;
            if (!node.hasAttribute(thai)) node.setAttribute(thai, node.getAttribute(name) ?? '');
            node.setAttribute(name, node.getAttribute(lang === 'en' ? `data-en-${name}` : thai));
        });
    });
    document.querySelectorAll('[data-set-lang]').forEach(button =>
        button.setAttribute('aria-pressed', String(button.dataset.setLang === lang)));
    document.dispatchEvent(new CustomEvent('langchange'));
}

/**
 * Signed-in screens have no switch and stay as they were designed (Thai), whatever was
 * chosen on the public pages. The choice itself is kept for the next public visit.
 */
export function showLanguageSwitch(visible) {
    document.querySelector('.lang-toggle')?.classList.toggle('hidden', !visible);
    apply(visible && stored() === 'en' ? 'en' : 'th');
}

/** Thai unless the reader chose English before (or followed a ?lang=en link). */
export function initLanguageToggle() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    const lang = fromUrl ?? stored();
    apply(lang === 'en' ? 'en' : 'th');
    if (fromUrl) remember(document.documentElement.lang);

    document.addEventListener('click', event => {
        const button = event.target.closest?.('[data-set-lang]');
        if (!button) return;
        remember(button.dataset.setLang);
        apply(button.dataset.setLang);
    });
}
