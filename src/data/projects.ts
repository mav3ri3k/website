import type { Layer } from '../content.config';

export interface Project {
	/** Mark shown on the drawing, e.g. W1. Keep stable once published. */
	mark: string;
	title: string;
	layers: [Layer, ...Layer[]];
	/** When the work started; positions the project on the time axis. */
	date: Date;
	/** Human date shown in the popup. */
	dateLabel: string;
	href: string;
	text: string;
	links: { label: string; href: string }[];
}

export const projects: Project[] = [
	{
		mark: 'W1',
		title: 'JAX Models',
		layers: ['models'],
		date: new Date('2025-06-06'),
		dateLabel: 'Jun 2025 – Feb 2026',
		href: 'https://github.com/mav3ri3k/jax-models',
		text: 'Models built from the ground up. Experiments across language, vision, and chess.',
		links: [
			{ label: 'Code', href: 'https://github.com/mav3ri3k/jax-models' },
			{ label: 'Language demo', href: 'https://colab.research.google.com/drive/1knhMolrlt2-UHq4J5W1VV3dpiCFKZXSG' },
			{ label: 'Vision demo', href: 'https://colab.research.google.com/drive/1A0M4ituAViVedqs8YU0WWUomBrc4wTjD' },
			{ label: 'Chess report', href: 'https://static.apurva-mishra.com/Playing_Video_Games_using_DL_Models.pdf' },
		],
	},
	{
		mark: 'W2',
		title: 'Rust, sandboxed',
		layers: ['compilers'],
		date: new Date('2024-06-01'),
		dateLabel: 'Summer 2024',
		href: 'https://summerofcode.withgoogle.com/archive/2024/projects/kXG0mZoj',
		text: 'Experimental support for running Rust procedural macros in WebAssembly. Built during Google Summer of Code.',
		links: [{ label: 'GSoC project', href: 'https://summerofcode.withgoogle.com/archive/2024/projects/kXG0mZoj' }],
	},
	{
		mark: 'W3',
		title: 'typ-browser',
		layers: ['interfaces'],
		date: new Date('2025-01-01'),
		dateLabel: 'Jan 2025',
		href: 'https://github.com/mav3ri3k/typ-browser',
		text: 'What if a browser spoke Typst? A document browser built with SwiftUI and Rust.',
		links: [{ label: 'Code', href: 'https://github.com/mav3ri3k/typ-browser' }],
	},
];
