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
