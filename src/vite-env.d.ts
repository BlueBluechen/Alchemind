/// <reference types="vite/client" />

// Support for figma:asset imports
declare module 'figma:asset/*' {
  const src: string;
  export default src;
}
