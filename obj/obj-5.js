// Вход:
const settings = { theme: 'dark', fontSize: 18 };
const defaultSettings = { theme: 'light', fontSize: 14, lang: 'ru', animations: true };

// Вызов:
function defaults(settings, defaultSettings) {
    let result = structuredClone(settings);
    for (const [key, value] of Object.entries(defaultSettings)) {
        if (!(key in result)) {
            result[key] = value
        }
    }
    return result
}

console.log(defaults(settings, defaultSettings))