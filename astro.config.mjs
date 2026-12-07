import { defineConfig } from 'astro/config';

// The former /alternative site is now the whole site (Spanish at /, English at /en/).
// Old addresses keep working: the first site's pages and every /alternative/... page redirect to their new place.
export default defineConfig({
  site: 'https://sebastianortizdezevallos.com',
  redirects: {
    '/about': '/en/',
    '/contact': '/en/contact/',
    '/projects/[slug]': '/en/projects/[slug]',
    '/alternative': '/',
    '/alternative/investigacion': '/investigacion/',
    '/alternative/investigacion/feral-taxonomy': '/investigacion/feral-taxonomy/',
    '/alternative/arquitectura': '/arquitectura/',
    '/alternative/muebles': '/muebles/',
    '/alternative/herramientas': '/herramientas/',
    '/alternative/cv': '/cv/',
    '/alternative/contacto': '/contacto/',
    '/alternative/proyectos/[slug]': '/proyectos/[slug]',
    '/alternative/en': '/en/',
    '/alternative/en/research': '/en/research/',
    '/alternative/en/research/feral-taxonomy': '/en/research/feral-taxonomy/',
    '/alternative/en/architecture': '/en/architecture/',
    '/alternative/en/furniture': '/en/furniture/',
    '/alternative/en/tools': '/en/tools/',
    '/alternative/en/cv': '/en/cv/',
    '/alternative/en/contact': '/en/contact/',
    '/alternative/en/projects/[slug]': '/en/projects/[slug]',
  },
});
