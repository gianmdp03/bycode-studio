export interface SiteConfig {
  companyName: string;
  brandName: string;
  domain: string;
  siteUrl: string;
  corporateUrl: string;
  locale: 'es-AR';
  htmlLang: 'es-AR';
  ogLocale: 'es_AR';
  country: string;
  /**
   * Número comercial oficial de WhatsApp en formato internacional sin "+", espacios ni guiones
   * (ej.: "5491112345678").
   * Dejar vacío ("") hasta que el propietario confirme el número definitivo:
   * la interfaz activará automáticamente el modo de copia del mensaje con feedback accesible.
   */
  whatsappNumber: string;
  whatsappConfigured: boolean;
  /**
   * Email comercial oficial opcional. Dejar vacío si aún no está definido para publicación.
   */
  contactEmail: string;
  /**
   * Información legal opcional aprobada por el propietario.
   */
  legalNotice: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    defaultOgImage: string;
  };
  i18n: {
    defaultLocale: 'es-AR';
    supportedLocales: readonly ['es-AR'];
    plannedLocales: readonly ['en'];
  };
}

const RAW_WHATSAPP_NUMBER = '5492236753142';

export const siteConfig: SiteConfig = {
  companyName: 'Bycode Software',
  brandName: 'Bycode Studio',
  domain: 'studio.bycode.com.ar',
  siteUrl: 'https://studio.bycode.com.ar',
  corporateUrl: 'https://bycode.com.ar',
  locale: 'es-AR',
  htmlLang: 'es-AR',
  ogLocale: 'es_AR',
  country: 'Argentina',
  whatsappNumber: RAW_WHATSAPP_NUMBER,
  whatsappConfigured: /^\d{10,15}$/.test(RAW_WHATSAPP_NUMBER),
  contactEmail: '',
  legalNotice: 'Bycode Studio es una unidad comercial de Bycode Software (Argentina).',
  seo: {
    defaultTitle: 'Bycode Studio | Desarrollo web, aplicaciones y sistemas a medida',
    defaultDescription:
      'Diseñamos y desarrollamos sitios web, tiendas, aplicaciones y sistemas a medida con estándar de ingeniería de producto. Probá nuestras demos y calculá una referencia inicial.',
    defaultOgImage: 'https://studio.bycode.com.ar/og/studio.png',
  },
  i18n: {
    defaultLocale: 'es-AR',
    supportedLocales: ['es-AR'],
    plannedLocales: ['en'],
  },
};
