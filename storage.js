/**
 * storage.js — Fala Bem 🇵🇹
 *
 * A thin wrapper around localStorage so every persistence call goes through
 * one place. When moving to a native app (Capacitor / React Native), swap
 * the three functions below to use AsyncStorage or @capacitor/preferences —
 * nothing else in the codebase needs to change.
 *
 * Keys used across the app:
 *   fb_visited          — array of lesson filenames the user has opened
 *   leitner_v1          — Leitner box state: { [wordKey]: { box, nextDue } }
 *   leitner_custom_v1   — user-added words: [{ pt, en, lesson }]
 *   indexView           — 'grid' | 'list' (index.html view preference)
 *   tooltipsEnabled     — 'true' | 'false' (hover translation hints)
 */

var Storage = (function () {

  function get(key, fallback) {
    if (fallback === undefined) fallback = null;
    try {
      var raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage.set failed for key:', key, e);
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  /* Convenience: read a raw string (not JSON-parsed) — for simple flags */
  function getRaw(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v !== null ? v : (fallback !== undefined ? fallback : null);
    } catch (e) {
      return fallback !== undefined ? fallback : null;
    }
  }

  function setRaw(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('Storage.setRaw failed for key:', key, e);
    }
  }

  return { get: get, set: set, remove: remove, getRaw: getRaw, setRaw: setRaw };

})();
