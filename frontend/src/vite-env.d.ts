/// <reference types="vite/client" />

// Allow importing .glsl files as strings via ?raw or the vite-plugin-glsl approach
// We use inline template literals in components, so this is for future .glsl imports
declare module '*.glsl' {
  const content: string;
  export default content;
}

declare module '*.vert' {
  const content: string;
  export default content;
}

declare module '*.frag' {
  const content: string;
  export default content;
}

// Lenis type augmentation — the lenis package ships its own types from v1.1+
// but we also declare the scroll event shape we use
declare module 'lenis' {
  interface LenisOptions {
    duration?: number;
    easing?: (t: number) => number;
    smoothWheel?: boolean;
    wheelMultiplier?: number;
    touchMultiplier?: number;
  }
}

