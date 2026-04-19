import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tsconfigPaths from 'vite-tsconfig-paths';
import svgr from 'vite-plugin-svgr';

export default defineConfig(({ mode }) => {
	return {
		plugins: [react(), tsconfigPaths(), svgr()],
		build: {
			outDir: 'dist',
			target: 'es2020',
			rollupOptions: {
				output: {
					manualChunks: (id) => {
						if (id.includes('node_modules')) {
							if (id.includes('@mui')) {
								return '@mui';
							}
							if (id.includes('react-router-dom')) {
								return 'react-router-dom';
							}

							if (id.includes('react-hook-form')) {
								return 'react-hook-form';
							}

							if (id.includes('yup')) {
								return 'yup';
							}
						}
					},
				},
			},
		},
	};
});
