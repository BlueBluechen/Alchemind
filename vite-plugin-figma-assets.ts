import type { Plugin } from 'vite';
import path from 'path';
import { existsSync } from 'fs';

/**
 * Vite plugin to handle figma:asset imports
 * Resolves figma:asset/... imports to actual image files in src/assets/
 */
export function figmaAssetsPlugin(): Plugin {
  return {
    name: 'figma-assets',
    enforce: 'pre', // Run before other plugins
    resolveId(id, importer) {
      // Intercept figma:asset imports
      if (id.startsWith('figma:asset/')) {
        // Extract the asset filename from the import
        const assetFilename = id.replace('figma:asset/', '');
        
        // Resolve to the actual file path in src/assets/
        const assetPath = path.resolve(process.cwd(), 'src', 'assets', assetFilename);
        
        // Check if file exists, if not return null to let Vite handle the error
        if (existsSync(assetPath)) {
          // Return the resolved path
          return assetPath;
        }
        
        // If file doesn't exist, return null to let Vite show the error
        return null;
      }
      return null;
    },
  };
}
