export function initQRGenerator() {
    const input = document.getElementById('qr-input');
    const generateBtn = document.getElementById('qr-generate');
    const container = document.getElementById('qr-container');
    const errorBox = document.getElementById('qr-error');

    let qrcode = null;

    generateBtn.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) {
            showError('Please enter text or a URL');
            return;
        }

        container.innerHTML = '';
        errorBox.classList.add('hidden');

        try {
            qrcode = new QRCode(container, {
                text: text,
                width: 160,
                height: 160,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        } catch (e) {
            showError('Generation failed. Ensure text isn\'t too long.');
        }
    });

    function showError(msg) {
        errorBox.textContent = msg;
        errorBox.classList.remove('hidden');
    }
}
