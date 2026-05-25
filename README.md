# Conquista Matematica

Videojuego web educativo de estrategia, conquista de territorios y aprendizaje matematico manipulativo.

## Creditos

- Idea original: Monica Marcela Polo
  - LinkedIn: https://www.linkedin.com/in/monica-marcela-p-62425381/
  - Instagram: https://www.instagram.com/mmpolor/
- Desarrollo tecnico: Julian Polo, a nombre de Raiz Digital
  - Raiz Hub Digital: https://agencia-site-psi.vercel.app/

## Desarrollo

```bash
npm install
npm run dev
```

## Verificacion

```bash
npm run lint
npm run build
```

El build genera una version estatica en `out/`, incluyendo `out/index.html`.

## Deploy en Vercel

Vercel puede detectar este proyecto como Next.js. La configuracion usa `output: "export"`, por lo que el build produce HTML estatico.

- Build command: `npm run build`
- Output directory: `out`
