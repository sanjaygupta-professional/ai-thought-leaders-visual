// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import astroMermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'AI Thought Leaders Visual',
			sidebar: [
				{
					label: 'Anthropic',
					items: [
                        {
                            label: 'Machines of Loving Grace',
                            collapsed: false,
                            items: [
                                { label: 'Overview', slug: 'anthropic/machines-of-loving-grace/overview' },
                                { label: 'Full Text', slug: 'anthropic/machines-of-loving-grace/full-text' },
                                { label: 'Key Concepts', slug: 'anthropic/machines-of-loving-grace/key-concepts' },
                            ]
                        }
					],
				},
			],
		}),
        astroMermaid()
	],
});