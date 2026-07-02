import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => {
  const gcsBaseUrl = env('GCS_BASE_URL');
  // CSP source matching requires a trailing slash for prefix matches; without it
  // only the exact URL matches, which blocks every actual object under the bucket.
  const gcsAssetSource = gcsBaseUrl
    ? gcsBaseUrl.endsWith('/')
      ? gcsBaseUrl
      : `${gcsBaseUrl}/`
    : 'https://storage.googleapis.com';

  return [
    'strapi::logger',
    'strapi::errors',
    {
      name: 'strapi::security',
      config: {
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'connect-src': ["'self'", 'https:'],
            'img-src': ["'self'", 'data:', 'blob:', gcsAssetSource],
            'media-src': ["'self'", 'data:', 'blob:', gcsAssetSource],
            upgradeInsecureRequests: null,
          },
        },
      },
    },
    'strapi::cors',
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};

export default config;
