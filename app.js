import { initJSONFormatter } from './tools/jsonFormatter.js';
import { initJWTDebugger } from './tools/jwtDebugger.js';
import { initBase64Converter } from './tools/base64Converter.js';
import { initURLConverter } from './tools/urlConverter.js';
import { initQRGenerator } from './tools/qrGenerator.js';
import { initColorToolkit } from './tools/colorToolkit.js';

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initTools();
});

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const html = document.documentElement;

    // Load initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const isDark = html.classList.contains('dark');
        const newTheme = isDark ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });

    function applyTheme(theme) {
        if (theme === 'dark') {
            html.classList.add('dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            html.classList.remove('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    }
}

function initTools() {
    initJSONFormatter();
    initJWTDebugger();
    initBase64Converter();
    initURLConverter();
    initQRGenerator();
    initColorToolkit();
}
