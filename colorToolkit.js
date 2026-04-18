export function initColorToolkit() {
    const picker = document.getElementById('color-picker');
    const hexText = document.getElementById('color-hex');
    const rgbText = document.getElementById('color-rgb');
    const preview = document.getElementById('color-preview');
    const contrastWhite = document.getElementById('contrast-white');
    const contrastBlack = document.getElementById('contrast-black');
    const passWhite = document.getElementById('pass-white');
    const passBlack = document.getElementById('pass-black');

    picker.addEventListener('input', (e) => {
        updateColor(e.target.value);
    });

    function updateColor(hex) {
        hex = hex.toUpperCase();
        const rgb = hexToRgb(hex);
        const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

        hexText.textContent = hex;
        rgbText.textContent = rgbStr;
        preview.style.backgroundColor = hex;

        // Contrast calculation
        const lum = getLuminance(rgb.r, rgb.g, rgb.b);
        const ratioWhite = getContrastRatio(lum, 1); // White is 1
        const ratioBlack = getContrastRatio(lum, 0); // Black is 0

        updateContrastDisplay(contrastWhite, passWhite, ratioWhite);
        updateContrastDisplay(contrastBlack, passBlack, ratioBlack);
    }

    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    function getLuminance(r, g, b) {
        const a = [r, g, b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    }

    function getContrastRatio(l1, l2) {
        const lighter = Math.max(l1, l2);
        const darker = Math.min(l1, l2);
        return (lighter + 0.05) / (darker + 0.05);
    }

    function updateContrastDisplay(ratioEl, passEl, ratio) {
        ratioEl.textContent = `Ratio: ${ratio.toFixed(2)}:1`;
        
        if (ratio >= 7) {
            passEl.textContent = 'AAA Pass';
            passEl.className = 'text-xs mt-1 text-green-600 dark:text-green-400 font-bold';
        } else if (ratio >= 4.5) {
            passEl.textContent = 'AA Pass';
            passEl.className = 'text-xs mt-1 text-blue-600 dark:text-blue-400 font-bold';
        } else if (ratio >= 3) {
            passEl.textContent = 'Large Text Only';
            passEl.className = 'text-xs mt-1 text-yellow-600 dark:text-yellow-400 font-bold';
        } else {
            passEl.textContent = 'Fail';
            passEl.className = 'text-xs mt-1 text-red-600 dark:text-red-400 font-bold';
        }
    }

    // Initial load
    updateColor(picker.value);
}
