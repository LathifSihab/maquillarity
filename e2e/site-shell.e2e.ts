import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './accessibility.js';

const mainNavigation = { name: 'Hoofdnavigatie' };
const contactCta = { name: 'Contact & Bookings' };

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test.describe('header (NAV-01)', () => {
	test('shows the wordmark linking home and the contact call to action', async ({ page }) => {
		const header = page.getByRole('banner');

		await expect(header.getByRole('link', { name: 'MAQUILLARTY, naar de homepage' })).toBeVisible();
		await expect(header.getByRole('link', contactCta)).toBeVisible();
	});

	test('offers a skip link as the first focusable element', async ({ page }) => {
		await page.keyboard.press('Tab');

		await expect(page.getByRole('link', { name: 'Naar de inhoud' })).toBeFocused();
	});

	test('shows the full navigation and marks the current page @desktop', async ({ page }) => {
		const nav = page.getByRole('navigation', mainNavigation);

		await expect(nav.getByRole('link', { name: 'Portfolio' })).toBeVisible();
		await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
		await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
	});

	test('shortens the contact label below 1024 px @mobile', async ({ page }) => {
		const contact = page.getByRole('banner').getByRole('link', contactCta);

		// innerText follows the CTA style's uppercase transform.
		await expect(contact).toHaveText(/^contact$/i, { useInnerText: true });
	});
});

test.describe('mobile menu (NAV-02) @mobile', () => {
	test('opens, moves focus inside and closes with Escape', async ({ page }) => {
		const toggle = page.getByRole('button', { name: 'Menu' });
		await expect(page.getByRole('navigation', mainNavigation)).toBeHidden();

		await toggle.click();
		const menu = page.getByRole('navigation', mainNavigation);
		await expect(menu.getByRole('link', { name: 'Home' })).toBeFocused();
		await expect(menu.getByRole('link', { name: 'Bridal Makeup & Hair' })).toBeVisible();
		await expect(page.getByRole('banner').getByRole('link', contactCta)).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect(toggle).toBeFocused();
	});

	test('has no accessibility violations while open', async ({ page }) => {
		await page.getByRole('button', { name: 'Menu' }).click();

		await expectNoAccessibilityViolations(page);
	});
});

test.describe('mobile menu without JavaScript @mobile', () => {
	test.use({ javaScriptEnabled: false });

	test('links to the footer navigation', async ({ page }) => {
		await expect(page.getByRole('link', { name: 'Menu' })).toHaveAttribute(
			'href',
			'#footer-navigation'
		);
	});
});

test.describe('footer (NAV-03)', () => {
	test('shows tagline, services, contact details and legal links', async ({ page }) => {
		const footer = page.getByRole('contentinfo');

		await expect(footer.getByText('All-round makeup studio · Kortrijk, België')).toBeVisible();
		await expect(footer.getByRole('link', { name: 'Face & Body Art' })).toBeVisible();
		await expect(footer.locator('address')).toBeVisible();
		await expect(footer.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
		await expect(footer.getByRole('link', { name: 'Juridische informatie' })).toHaveAttribute(
			'href',
			'/juridisch'
		);
	});
});

test('the page has no accessibility violations (A11Y-01)', async ({ page }) => {
	await expectNoAccessibilityViolations(page);
});

test('the page loads without Content-Security-Policy violations', async ({ page }) => {
	const violations: string[] = [];
	page.on('console', (message) => {
		if (message.text().includes('Content Security Policy')) violations.push(message.text());
	});

	await page.goto('/');
	await page.waitForLoadState('networkidle');

	expect(violations).toEqual([]);
});

test('the page is Dutch and sent with security headers', async ({ page }) => {
	const response = await page.goto('/');
	const headers = response?.headers() ?? {};

	await expect(page.locator('html')).toHaveAttribute('lang', 'nl-BE');
	expect(headers['content-security-policy']).toContain("script-src 'self'");
	expect(headers['x-content-type-options']).toBe('nosniff');
	expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
});
