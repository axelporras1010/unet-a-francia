// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Si el repositorio cambia de dueño o de nombre, actualiza estas dos líneas.
const GITHUB_USER = 'axelporras1010';
const REPO = 'unet-a-francia';
const BASE = `/${REPO}`;

/**
 * Permite escribir enlaces como /financiar/visa/ en los .md sin preocuparse por la
 * carpeta del sitio en GitHub Pages: les agrega /unet-a-francia delante.
 */
function rehypeBaseLinks() {
	/** @param {unknown} value */
	const needsBase = (value) =>
		typeof value === 'string' &&
		value.startsWith('/') &&
		!value.startsWith('//') &&
		!value.startsWith(BASE + '/') &&
		value !== BASE;

	/** @param {any} node */
	const walk = (node) => {
		// Enlaces e imágenes de Markdown normal
		if (node.type === 'element') {
			for (const attr of ['href', 'src']) {
				if (needsBase(node.properties?.[attr])) node.properties[attr] = BASE + node.properties[attr];
			}
		}
		// Componentes en .mdx, por ejemplo <LinkCard href="/financiar/visa/" />
		if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
			for (const attr of node.attributes ?? []) {
				if ((attr.name === 'href' || attr.name === 'src') && needsBase(attr.value)) {
					attr.value = BASE + attr.value;
				}
			}
		}
		if (Array.isArray(node.children)) node.children.forEach(walk);
	};
	return (/** @type {any} */ tree) => walk(tree);
}

/**
 * En las páginas de plantillas, resalta el texto entre [corchetes] para que se
 * vea de un vistazo qué hay que reemplazar.
 */
function rehypeResaltarRellenos() {
	const PATRON = /\[[^\[\]\n]{1,80}\]/g;
	/** @param {any} node */
	const walk = (node) => {
		if (!Array.isArray(node.children)) return;
		if (node.type === 'element' && (node.tagName === 'code' || node.tagName === 'pre')) return;
		/** @type {any[]} */
		const nuevos = [];
		for (const child of node.children) {
			if (child.type === 'text' && PATRON.test(child.value)) {
				PATRON.lastIndex = 0;
				let ultimo = 0;
				for (const m of child.value.matchAll(PATRON)) {
					const i = m.index ?? 0;
					if (i > ultimo) nuevos.push({ type: 'text', value: child.value.slice(ultimo, i) });
					nuevos.push({
						type: 'element',
						tagName: 'mark',
						properties: { className: ['relleno'] },
						children: [{ type: 'text', value: m[0] }],
					});
					ultimo = i + m[0].length;
				}
				if (ultimo < child.value.length) nuevos.push({ type: 'text', value: child.value.slice(ultimo) });
			} else {
				walk(child);
				nuevos.push(child);
			}
		}
		node.children = nuevos;
	};
	return (/** @type {any} */ tree, /** @type {any} */ file) => {
		const ruta = String(file?.path ?? file?.history?.[0] ?? '');
		if (ruta.includes('/plantillas/')) walk(tree);
	};
}

export default defineConfig({
	site: `https://${GITHUB_USER}.github.io`,
	base: BASE,
	markdown: {
		rehypePlugins: [rehypeBaseLinks, rehypeResaltarRellenos],
	},
	integrations: [
		starlight({
			title: 'De la UNET a Francia',
			description:
				'Guía hecha por estudiantes de la UNET para estudiar en Francia con los dobles diplomas: postulación, visa, costos, becas, vida allá y modelos de CV y lettres.',
			logo: { src: './src/assets/logo.svg', alt: 'De la UNET a Francia' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Español', lang: 'es' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: `https://github.com/${GITHUB_USER}/${REPO}` },
			],
			editLink: {
				baseUrl: `https://github.com/${GITHUB_USER}/${REPO}/edit/main/`,
			},
			lastUpdated: true,
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Inicio', link: '/' },
				{ label: 'Prepárate y postula', items: [{ autogenerate: { directory: 'postular' } }] },
				{ label: 'Financiamiento y visa', items: [{ autogenerate: { directory: 'financiar' } }] },
				{ label: 'Cuando te admitan', items: [{ autogenerate: { directory: 'admitido' } }] },
				{ label: 'Preguntas frecuentes', link: '/preguntas-frecuentes/' },
				{
					label: 'Modelos de CV y lettres',
					items: [
						{ label: 'Cómo usar los modelos', link: '/plantillas/' },
						{ label: 'CV', items: [{ autogenerate: { directory: 'plantillas/cv' } }] },
						{ label: 'Lettres y cartas', items: [{ autogenerate: { directory: 'plantillas/lettres' } }] },
						{ label: 'Otros documentos', items: [{ autogenerate: { directory: 'plantillas/otros' } }] },
					],
				},
				{ label: 'Otros convenios', items: [{ autogenerate: { directory: 'otros-convenios' } }] },
				{ label: 'Colabora', items: [{ autogenerate: { directory: 'colabora' } }] },
			],
		}),
	],
});
