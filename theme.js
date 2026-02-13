// Apply CSS variables and animations from config
function applyTheme() {
    const config = window.VALENTINE_CONFIG;
    if (!config) return;

    const root = document.documentElement;

    // -------------------------
    // Colors (use defaults if missing)
    // -------------------------
    const colors = config.colors || {};
    root.style.setProperty('--background-color-1', colors.backgroundStart || '#ffafbd');
    root.style.setProperty('--background-color-2', colors.backgroundEnd || '#ffc3a0');
    root.style.setProperty('--button-color', colors.buttonBackground || '#ff6b6b');
    root.style.setProperty('--button-hover', colors.buttonHover || '#ff8787');
    root.style.setProperty('--text-color', colors.textColor || '#ff4757');

    // -------------------------
    // Animations (use defaults if missing)
    // -------------------------
    const animations = config.animations || {};
    root.style.setProperty('--float-duration', animations.floatDuration || '10s');
    root.style.setProperty('--float-distance', animations.floatDistance || '100vh');
    root.style.setProperty('--bounce-speed', animations.bounceSpeed || '1s');
    root.style.setProperty('--heart-explosion-size', animations.heartExplosionSize || '1.5');

    // -------------------------
    // Floating emoji font size (optional)
    // -------------------------
    root.style.setProperty('--emoji-min-size', animations.emojiMinSize || '16px');
    root.style.setProperty('--emoji-max-size', animations.emojiMaxSize || '40px');
}

// Apply theme when the page loads
window.addEventListener('DOMContentLoaded', applyTheme);