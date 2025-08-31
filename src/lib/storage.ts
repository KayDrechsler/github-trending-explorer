/*
 * # Storage helpers - Client state for “stars” (in localStorage)
 */
export const loadJSON = <T>(key: string, fallback: T): T => {
    try {
        const raw = localStorage.getItem(key);

        if (!raw) return fallback;

        return JSON.parse(raw) as T;
    } catch {
        return fallback;
    }
};

export const saveJSON = <T>(key: string, value: T): void => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.error("Failed to save to localStorage", err);
    }
};
