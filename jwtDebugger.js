export function initJWTDebugger() {
    const input = document.getElementById('jwt-input');
    const decodeBtn = document.getElementById('jwt-decode');
    const output = document.getElementById('jwt-output');
    const headerPre = document.getElementById('jwt-header');
    const payloadPre = document.getElementById('jwt-payload');
    const errorBox = document.getElementById('jwt-error');

    decodeBtn.addEventListener('click', () => {
        const token = input.value.trim();
        if (!token) {
            showError('Please paste a JWT token');
            return;
        }

        const parts = token.split('.');
        if (parts.length !== 3) {
            showError('Invalid JWT format: Should have 3 parts separated by dots');
            return;
        }

        try {
            const header = JSON.parse(decodeBase64Url(parts[0]));
            const payload = JSON.parse(decodeBase64Url(parts[1]));

            headerPre.textContent = JSON.stringify(header, null, 2);
            payloadPre.textContent = JSON.stringify(payload, null, 2);

            output.classList.remove('hidden');
            errorBox.classList.add('hidden');
        } catch (e) {
            showError('Decoding failed: ' + e.message);
        }
    });

    function decodeBase64Url(str) {
        // Replace URL-safe characters
        str = str.replace(/-/g, '+').replace(/_/g, '/');
        // Add padding if needed
        while (str.length % 4 !== 0) str += '=';
        return atob(str);
    }

    function showError(msg) {
        errorBox.textContent = msg;
        errorBox.classList.remove('hidden');
        output.classList.add('hidden');
    }
}
