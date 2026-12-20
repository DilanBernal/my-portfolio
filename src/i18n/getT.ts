import en from './locales/en/en.json'
import es from './locales/es/es.json'

export function getT(lang: i18n_avaliable, section: i18nSections): any {
  switch (lang) {
    case "en":
      return en[section];
    case "es":
      return es[section];
    default:
      return es[section]
  }
}

export type i18nSections = "Home" | "MyInfo" | "Accessibility" | "Glossary" | "Projects" | "Header" | "Experience" | "Contact";
export type i18n_avaliable = "en" | 'es';