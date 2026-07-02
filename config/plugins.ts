import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => {
  const useGcsUploadProvider = env('NODE_ENV') === 'production' && !!env('GCS_BUCKET_NAME');
  // The GCS provider rejects `serviceAccount: null` (zod schema expects an
  // object or an absent key). Omit the key entirely when no JSON is supplied
  // so the GCS client falls back to Application Default Credentials — i.e.
  // the Cloud Run service account on production.
  const serviceAccount = env('NODE_ENV') === 'production' &&  env.json('GCS_SERVICE_ACCOUNT', null);

  return {
    upload: {
      config: useGcsUploadProvider
        ? {
            provider: '@strapi-community/strapi-provider-upload-google-cloud-storage',
            providerOptions: {
              bucketName: env('GCS_BUCKET_NAME'),
              basePath: env('GCS_BASE_PATH', ''),
              baseUrl: env('GCS_BASE_URL', ''),
              publicFiles: env.bool('GCS_PUBLIC_FILES', true),
              uniform: env.bool('GCS_UNIFORM', false),
              ...(serviceAccount ? { serviceAccount } : {}),
            },
          }
        : {},
    },
  };
};

export default config;
