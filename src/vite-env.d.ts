/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_SENTRY_DSN?: string;
  readonly VITE_VERCEL_ENV?: string;
  readonly VITE_VERCEL_GIT_COMMIT_REF?: string;
  readonly VITE_OMNI_ALLOW_PREVIEW_INDEX?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
