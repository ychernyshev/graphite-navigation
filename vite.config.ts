import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
    build: {
        lib: {
            entry: 'src/index.ts',
            name: 'GraphiteNavigation',
            fileName: 'graphite-navigation',
        },
    },
    plugins: [
        dts({ insertTypesEntry: true }),
    ],
});
