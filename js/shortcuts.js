/* ============================
   shortcuts.js — Keyboard Shortcuts
   Global hotkeys for power users.
   ============================ */

const SHORTCUTS = {
    '/': { action: 'focusSearch', label: 'Focus search' },
    'r': { action: 'refresh', label: 'Refresh weather' },
    'f': { action: 'toggleFav', label: 'Add/remove favorite' },
    'u': { action: 'toggleUnit', label: 'Toggle °C/°F' },
    '?': { action: 'showHelp', label: 'Show shortcuts' },
    'Escape': { action: 'closeOverlays', label: 'Close overlays' },
};

let shortcutsToast = null;

function initShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ignore if typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            if (e.key === 'Escape') {
                e.target.blur();
                hideSuggestions();
            }
            return;
        }

        const shortcut = SHORTCUTS[e.key];
        if (!shortcut) return;

        e.preventDefault();

        switch (shortcut.action) {
            case 'focusSearch':
                document.getElementById('location-input').focus();
                break;
            case 'refresh':
                document.getElementById('refresh-btn').click();
                break;
            case 'toggleFav':
                if (currentLocation) {
                    const resolved = document.getElementById('resolved-address').textContent;
                    const name = resolved || currentLocation;
                    if (isFavorite(name)) {
                        removeFavorite(name);
                        showToast('Removed from favorites');
                    } else {
                        saveFavorite(name);
                        showToast('Added to favorites ★');
                    }
                    loadFavorites();
                }
                break;
            case 'toggleUnit':
                document.getElementById('unit-toggle').click();
                break;
            case 'showHelp':
                showShortcutsHelp();
                break;
            case 'closeOverlays':
                hideShortcutsHelp();
                hideSuggestions();
                break;
        }
    });
}

/* ---------- Toast Notification ---------- */
function showToast(message) {
    // Remove existing
    if (shortcutsToast) shortcutsToast.remove();

    shortcutsToast = document.createElement('div');
    shortcutsToast.className = 'toast';
    shortcutsToast.textContent = message;
    document.body.appendChild(shortcutsToast);

    requestAnimationFrame(() => shortcutsToast.classList.add('visible'));

    setTimeout(() => {
        shortcutsToast.classList.remove('visible');
        setTimeout(() => shortcutsToast.remove(), 300);
    }, 2000);
}

/* ---------- Shortcuts Help Modal ---------- */
function showShortcutsHelp() {
    if (document.getElementById('shortcuts-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'shortcuts-modal';
    modal.className = 'shortcuts-modal';

    let rows = '';
    for (const [key, { label }] of Object.entries(SHORTCUTS)) {
        const displayKey = key === '/' ? '/' : key === '?' ? '?' : key === 'Escape' ? 'Esc' : key.toUpperCase();
        rows += `<div class="shortcut-row"><kbd>${displayKey}</kbd><span>${label}</span></div>`;
    }

    modal.innerHTML =
        `<div class="shortcuts-content">` +
        `<h3>Keyboard Shortcuts</h3>` +
        `${rows}` +
        `<p class="shortcuts-dismiss">Press <kbd>Esc</kbd> or <kbd>?</kbd> to close</p>` +
        `</div>`;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideShortcutsHelp();
    });

    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('visible'));
}

function hideShortcutsHelp() {
    const modal = document.getElementById('shortcuts-modal');
    if (!modal) return;
    modal.classList.remove('visible');
    setTimeout(() => modal.remove(), 300);
}

// Init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initShortcuts);
