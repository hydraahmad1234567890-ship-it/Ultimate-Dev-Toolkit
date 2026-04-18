export function initJSONFormatter() {
    const input = document.getElementById('json-input');
    const formatBtn = document.getElementById('json-format');
    const minifyBtn = document.getElementById('json-minify');
    const status = document.getElementById('json-status');

    formatBtn.addEventListener('click', () => {
        processJSON(true);
    });

    minifyBtn.addEventListener('click', () => {
        processJSON(false);
    });

    function processJSON(pretty) {
        const val = input.value.trim();
        if (!val) {
            showStatus('Please enter some JSON', 'error');
            return;
        }

        try {
            const obj = JSON.parse(val);
            input.value = pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
            showStatus(pretty ? 'Formatted successfully' : 'Minified successfully', 'success');
        } catch (e) {
            showStatus('Invalid JSON: ' + e.message, 'error');
        }
    }

    function showStatus(msg, type) {
        status.textContent = msg;
        status.className = `status-box ${type}`;
        status.classList.remove('hidden');
        setTimeout(() => {
            status.classList.add('hidden');
        }, 3000);
    }
}
