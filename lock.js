window.lock = {
    EDITOR_CODE: "master2030",
    SESSION_KEY: "smart_composition_editor_unlocked",

    init() {
        this.wrapEditorToggle();
    },

    isEditorUnlocked() {
        return sessionStorage.getItem(this.SESSION_KEY) === "true";
    },

    setEditorUnlocked() {
        sessionStorage.setItem(this.SESSION_KEY, "true");
    },

    showStatus(elId, message) {
        const el = document.getElementById(elId);
        if (!el) return;
        el.textContent = message;
        el.classList.remove('hidden');
    },

    hideStatus(elId) {
        const el = document.getElementById(elId);
        if (el) el.classList.add('hidden');
    },

    wrapEditorToggle() {
        const originalToggle = window.app.toggleAdminMode.bind(window.app);

        window.app.toggleAdminMode = () => {
            const goingToEditor = window.app.currentViewZone === 'student-zone';
            if (goingToEditor && !this.isEditorUnlocked()) {
                document.getElementById('editor-code-modal').classList.remove('hidden');
                const input = document.getElementById('editor-code-input');
                input.value = '';
                input.focus();
                this.hideStatus('editor-code-status');
                return;
            }
            originalToggle();
        };
    },

    cancelEditorPrompt() {
        document.getElementById('editor-code-modal').classList.add('hidden');
        document.getElementById('editor-code-input').value = '';
        this.hideStatus('editor-code-status');
    },

    tryEditorUnlock() {
        const input = document.getElementById('editor-code-input');
        const code = input.value.trim();
        if (!code) return;

        if (code.toLowerCase() === this.EDITOR_CODE.toLowerCase()) {
            this.setEditorUnlocked();
            document.getElementById('editor-code-modal').classList.add('hidden');
            input.value = '';
            this.hideStatus('editor-code-status');
            window.app.toggleAdminMode();
        } else {
            this.showStatus('editor-code-status', 'Code éditeur incorrect.');
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    window.lock.init();
});
