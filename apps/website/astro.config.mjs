// @ts-check
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// The pull request preview builds under another base path.
const base = process.env.SITE_BASE ?? '/jest-watch-suspend/'

export default defineConfig({
	site: 'https://repobuddy.github.io',
	base,
	server: { open: base },
	vite: { plugins: [tailwindcss()] },
	integrations: [
		starlight({
			title: 'jest-watch-suspend',
			description: 'Pause and resume test runs in Jest watch mode with a key press.',
			favicon: '/img/logo.svg',
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				alt: 'jest-watch-suspend'
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/repobuddy/jest-watch-suspend' }],
			customCss: ['./src/styles/global.css'],
			sidebar: [
				{ label: 'Overview', link: '/' },
				{ label: 'Options and keys', slug: 'reference' },
				{ label: 'What suspend does', slug: 'behavior' }
			]
		})
	]
})
