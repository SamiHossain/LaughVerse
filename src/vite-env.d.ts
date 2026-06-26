/// <reference types="vite/client" />

// Extend Vite's ImportMetaEnv with our app-specific env variables
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
