import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.js'),
            name: 'ScormAgain',
            fileName: (format) => {
                if (format === 'es') {
                    return 'scorm-again-build-library.js';
                }
                return `scorm-again-build-library.${format}.js`;
            },
            formats: ['es', 'umd']
        },
        sourcemap: true,
        minify: true, 
        rollupOptions: {
            output: {
                globals: {
                },
                name: 'ScormAgain'
            },
            onwarn(warning, warn) {
                if (
                    warning.code === 'UNUSED_EXTERNAL_IMPORT' ||
                    warning.code === 'UNRESOLVED_IMPORT'
                ) {
                    throw new Error(`Build failed due to Rollup warning: ${warning.message}`);
                }
                warn(warning);
            }
        },
        outDir: 'dist',
        emptyOutDir: true
    }
});
