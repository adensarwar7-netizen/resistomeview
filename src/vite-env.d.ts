/// <reference types="vite/client" />

/* Vitest stubs every CSS import, so the motion tests read the stylesheet off disk instead. The
   repository carries no @types/node, and adding one for a single test call is not worth it. */
declare module 'node:fs' {
  export function readFileSync(path: string | URL, encoding: 'utf8'): string
}
