import { defineConfig, devices } from '@playwright/test';

const MOBILE_VIEWPORT = { width: 375, height: 812 };
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };

export default defineConfig({
	testDir: 'e2e',
	testMatch: '**/*.e2e.ts',
	webServer: { command: 'npm run build && npm run preview', port: 4173 },
	use: { baseURL: 'http://localhost:4173' },
	// Tests tagged @mobile or @desktop run only at that width; untagged tests run at both.
	projects: [
		{
			name: 'mobile',
			grepInvert: /@desktop/,
			use: { ...devices['Desktop Chrome'], viewport: MOBILE_VIEWPORT, hasTouch: true }
		},
		{
			name: 'desktop',
			grepInvert: /@mobile/,
			use: { ...devices['Desktop Chrome'], viewport: DESKTOP_VIEWPORT }
		}
	]
});
