# TC2 Gadgets · plantilla BLOK

BLOK es un estudio de diseño ficticio. Tu trabajo: agregar **4 gadgets distintos** a BLOK, a mano y sin IA. Casi todos van en `src/pages/index.astro`; el WhatsApp flotante y la barra fija van en `src/layouts/Layout.astro`.
Las instrucciones completas están en el PDF **8-TC2-Gadgets** (Canvas).

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:4321 en Chrome.

## Qué hay aquí

- `src/pages/index.astro`: el inicio. Tiene 4 marcas `<!-- GADGET: aquí -->` donde van tus gadgets.
- `src/components/`: encabezado y pie de BLOK. Tus gadgets van en `src/components/gadgets/` (créala).
- `fotos-practica/`: fotos para los gadgets que llevan imágenes, ya con las carpetas y los nombres de `gadgets-codigo.txt`. Copia a `public/` la carpeta que necesites.
- `src/styles/global.css`: los colores y las fuentes de BLOK. No hace falta tocarlo: los gadgets los toman solos.

## Antes de entregar

```bash
npm run verificar
```

Debe terminar sin errores. Después súbelo a un repositorio público de GitHub y pega el enlace en Canvas.
