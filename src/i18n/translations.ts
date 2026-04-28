export type Language = 'es' | 'en';

export const translations = {
  es: {
    settings: 'Ajustes',
    sound: 'Sonido',
    enableSound: 'Activar sonido',
    volume: 'Volumen',
    vibration: 'Vibración',
    enableVibration: 'Activar vibración',
    language: 'Idioma',
    spanish: 'Español',
    english: 'Inglés',
    back: 'Volver',
    play: 'Jugar',
  },
  en: {
    settings: 'Settings',
    sound: 'Sound',
    enableSound: 'Enable sound',
    volume: 'Volume',
    vibration: 'Vibration',
    enableVibration: 'Enable vibration',
    language: 'Language',
    spanish: 'Spanish',
    english: 'English',
    back: 'Back',
    play: 'Play',
  },
} as const;

export type TranslationKey = keyof typeof translations.es;
