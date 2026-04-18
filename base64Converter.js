export function initBase64Converter() {
    const textInput = document.getElementById('base64-text');
    const base64Input = document.getElementById('base64-result');
    const encodeBtn = document.getElementById('base64-encode');
    const decodeBtn = document.getElementById('base64-decode');
    const errorBox = document.getElementById('base64-error');

    encodeBtn.addEventListener('click', () => {
        const text = textInput.value;
        if (!text) return;
        
        try {
            const bytes = new TextEncoder().encode(text);
            const binary = String.fromCharCode.apply(null, bytes);
            base64Input.value = btoa(binary);
            errorBox.classList.add('hidden');
        } catch (e) {
            showError('Encoding failed: ' + e.message);
        }
    });

    decodeBtn.addEventListener('click', () => {
        const base64 = base64Input.value.trim();
        if (!base64) return;

        try {
            const binary = atob(base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            textInput.value = new TextDecoder().decode(bytes);
            errorBox.classList.add('hidden');
        } catch (e) {
            showError('Invalid Base64: ' + e.message);
        }
    });

    function showError(msg) {
        errorBox.textContent = msg;
        errorBox.classList.remove('hidden');
        setTimeout(() => errorBox.classList.add('hidden'), 3000);
    }
}
