# Cómo contribuir

Gracias por ayudar a los que vienen. Esta guía solo sirve si se mantiene al día, y eso depende de los estudiantes que ya pasaron por el proceso.

## Lo más fácil: editar desde el navegador

En cada página del sitio hay un botón **«Editar página»**. Te lleva al archivo en GitHub, lo cambias, describes en una línea qué cambiaste y por qué, y haces clic en **«Propose changes»**. Alguien que mantiene el repositorio lo revisa y lo publica.

La explicación paso a paso para no programadores está en el sitio: [Cómo editar esta guía](https://axelporras1010.github.io/unet-a-francia/colabora/como-editar/).

## Reglas de contenido

1. **Nada de datos personales.** Revisa la [lista de privacidad](https://axelporras1010.github.io/unet-a-francia/colabora/privacidad/) antes de subir cualquier cosa. Todo lo que entra al repositorio queda en el historial aunque después se borre.
2. **Montos y requisitos con fuente oficial y con año.** Pon el enlace en la descripción del pull request.
3. **Español claro, con «tú».** Frases cortas. Explica las siglas la primera vez.
4. **Una idea por cambio.** Es más fácil de revisar.

## Cómo está organizado

```
src/
├── content/docs/          ← todas las páginas del sitio (Markdown / MDX)
│   ├── index.mdx          ← portada
│   ├── postular/          ← prepárate y postula (programa, preparación, postulación, entrevista)
│   ├── financiar/         ← financiamiento y visa
│   ├── admitido/          ← primer mes y vida allá
│   ├── preguntas-frecuentes.md
│   ├── plantillas/        ← modelos de CV, lettres y otros documentos
│   │   ├── cv/_plantilla-cv.mdx          ← copia esto para un CV nuevo
│   │   └── lettres/_plantilla-lettre.mdx ← copia esto para una carta nueva
│   ├── otros-convenios/   ← Arts et Métiers y otros
│   └── colabora/          ← cómo contribuir
├── components/            ← componentes visuales (ruta, cifras, calculadora, descarga)
├── assets/                ← logo e ilustraciones
└── styles/custom.css      ← colores del sitio
public/
└── descargas/             ← archivos .docx / .pdf que se descargan desde las plantillas
astro.config.mjs           ← título, menú lateral y configuración
```

- **Una página nueva** es un archivo `.md` o `.mdx` en `src/content/docs/`. Aparece sola en el menú de su carpeta. El orden se controla con `sidebar.order` en el encabezado del archivo.
- **Los archivos que empiezan con `_`** no se publican: son plantillas para copiar.
- **En las páginas de plantillas,** el texto entre `[corchetes]` se resalta automáticamente.
- **Los enlaces internos** se escriben desde la raíz, por ejemplo `/financiar/visa/`. El sitio les agrega la carpeta de GitHub Pages solo.

Los componentes disponibles en `.mdx` son los de [Starlight](https://starlight.astro.build/components/using-components/) (`Aside`, `Card`, `CardGrid`, `LinkCard`, `Steps`, `Tabs`…) más estos propios:

| Componente | Para qué |
| --- | --- |
| `<Ruta pasos={[...]} />` | Línea de tiempo de pasos numerados |
| `<Cifras items={[...]} />` | Cifras destacadas en tarjetas |
| `<Presupuesto />` | Calculadora de presupuesto mensual |
| `<Descarga archivo="x.docx" />` | Botón para descargar un archivo de `public/descargas/` |

## Correr el sitio en tu computadora

Necesitas [Node.js](https://nodejs.org) 22 o más reciente.

```bash
npm install
npm run dev       # abre http://localhost:4321/unet-a-francia/
npm run build     # genera el sitio en dist/
```

## Publicación

Cada cambio que entra a la rama `main` se publica solo en GitHub Pages con la acción `.github/workflows/deploy.yml`. Si el repositorio cambia de dueño o de nombre, actualiza `GITHUB_USER` y `REPO` en `astro.config.mjs` y los enlaces de este archivo y del README.
