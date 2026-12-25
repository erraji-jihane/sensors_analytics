/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where the dashboard finds the API. Unset: same site in production, localhost:3001 in development. */
  readonly REACT_APP_API_URL?: string;
}
