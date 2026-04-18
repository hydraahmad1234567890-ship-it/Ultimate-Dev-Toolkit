export function initURLConverter() {
    const input = document.getElementById('url-input');
    const encodeBtn = document.getElementById('url-encode');
    const decodeBtn = document.getElementById('url-decode');
    const output = document.getElementById('url-output');
    const copyBtn = document.getElementById('url-copy');

    encodeBtn.addEventListener('click', () => {
        const val = input.value;
        if (!val) return;
        output.textContent = encodeURIComponent(val);
    });

    decodeBtn.addEventListener('click', () => {
        const val = input.value;
        if (!val) return;
        try {
            output.textContent = decodeURIComponent(val);
        } catch (e) {
            output.textContent = 'Error: ' + e.message;
        }
    });

    copyBtn.addEventListener('click', () => {
        const text = output.textContent;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✅';
            setTimeout(() => {
                copyBtn.textContent = '📋';
            }, 1500);
        });
    });
}
