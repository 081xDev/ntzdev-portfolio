# NtzDev — Portfólio

Portfólio de desenvolvedor: fundo com foto + aurora animada, player de áudio
ambiente, reveal on scroll, glassmorphism e deploy zero-config no Vercel.

**Stack:** Next.js 15.5 (App Router) · React 19 · TypeScript · Tailwind CSS v4

---

## 1. Rodar local

```bash
cd ntzdev-portfolio
npm install
npm run dev
```

Abre em <http://localhost:3000>.

```bash
npm run build   # build de produção
npm start       # serve o build
```

---

## 2. Seus três arquivos

Solta cada arquivo no caminho exato abaixo. **Não precisa editar código** — o
site detecta e usa sozinho. Se um arquivo faltar, o site não quebra: o fundo cai
para a aurora animada e o botão de áudio desaparece.

| O que é | Caminho exato | Especificação |
|---|---|---|
| Foto de fundo | `public/img/background.jpg` | JPG paisagem, 2400×1600+, &lt; 500 KB |
| Ícone | `public/img/icon.png` | PNG quadrado, 1024×1024, também vira favicon e OG |
| Música | `public/audio/ambient.mp3` | MP3, 128 kbps, &lt; 5 MB |

Cada pasta já tem um arquivo `.md` explicando os detalhes. Pode apagar depois.

---

## 3. Editar seu conteúdo — um arquivo só

**Tudo** que aparece na página sai de `src/site.config.ts`. Texto, links,
projetos, stack, comportamento do áudio.

```ts
export const siteConfig = {
  name: "NtzDev",
  role: "Developer",
  headline: "I build things that run.",
  bio: "…",
  location: "Brasil",

  githubUser: "081XDEV",
  links: [
    { label: "GitHub", href: "https://github.com/081XDEV", icon: "github" },
    // descomenta o que for usar:
    // { label: "X",        href: "https://x.com/SEU_USER",           icon: "x" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/SEU_USER", icon: "linkedin" },
    // { label: "Discord",  href: "https://discord.com/users/ID",     icon: "discord" },
    // { label: "Email",    href: "mailto:seu@email.com",             icon: "mail" },
  ],
  // …
};
```

### Trocar os projetos

Os três projetos em `siteConfig.projects` são placeholders. Substitui por reais:

```ts
{
  name: "Nome do projeto",
  blurb: "Uma linha: o que faz e qual problema resolve.",
  stack: ["Go", "Redis", "Docker"],
  href: "https://github.com/081XDEV/repo",
  tag: "2025",        // opcional
  featured: true,     // opcional — ocupa 2 colunas no desktop
}
```

3 a 6 projetos ficam bem. Com `featured` no primeiro, o grid ganha hierarquia.

### Trocar a cor de destaque

Em `src/app/globals.css`, no bloco `:root`:

```css
--accent: 190 100% 55%;   /* ciano elétrico — valor em HSL sem vírgulas */
--accent-2: 265 90% 65%;  /* roxo — o segundo tom do gradiente */
```

Mudar esses dois re-hue o site inteiro: brilhos, bordas, gradiente do título,
seleção de texto, barra de progresso.

### Comportamento do áudio

```ts
audioMeta: {
  title: "Ambient",
  artist: "NtzDev",
  volume: 0.35,        // volume final, 0..1
  fadeSeconds: 2.5,    // duração do fade in/out
  startMuted: true,    // começa mudo e sobe no primeiro gesto do visitante
}
```

---

## 4. Deploy no Vercel

### Opção A — via GitHub (recomendado, ganha CI + preview de cada commit)

```bash
cd ntzdev-portfolio
git init
git add .
git commit -m "portfolio inicial"
git branch -M main
git remote add origin https://github.com/081XDEV/ntzdev-portfolio.git
git push -u origin main
```

Depois:

1. Entra em <https://vercel.com/new>
2. **Import Git Repository** → escolhe `ntzdev-portfolio`
3. O Vercel detecta Next.js sozinho. Não muda nenhuma configuração.
4. **Deploy**.

Cada `git push` na `main` republica sozinho. Cada PR ganha uma URL de preview.

### Opção B — via CLI (sem passar pelo GitHub)

```bash
npm i -g vercel
cd ntzdev-portfolio
vercel          # preview
vercel --prod   # produção
```

### Domínio próprio

Vercel → projeto → **Settings → Domains → Add**. Aponta o DNS conforme a
instrução que ele mostrar (registro `A` para apex, `CNAME` para `www`). O SSL é
emitido automaticamente.

### Depois do primeiro deploy

Volta em `src/site.config.ts` e ajusta a URL real, senão o canonical, o sitemap
e o preview de link apontam para o domínio errado:

```ts
url: "https://seu-dominio.vercel.app",
```

---

## 5. Estrutura

```
ntzdev-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # metadata, OG, fontes, JSON-LD
│   │   ├── page.tsx          # monta as seções
│   │   ├── globals.css       # design tokens, aurora, animações
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── background-field.tsx   # foto + aurora, degradação silenciosa
│   │   ├── audio-player.tsx       # autoplay mudo + fade via Web Audio
│   │   ├── nav.tsx                # sticky, section highlight, menu mobile
│   │   ├── hero.tsx               # typewriter, CTAs
│   │   ├── about-stack.tsx        # sobre, stack, marquee
│   │   ├── projects.tsx           # grid de projetos
│   │   ├── contact.tsx            # contato + footer
│   │   ├── scroll-progress.tsx    # barra de progresso
│   │   ├── reveal-observer.tsx    # IntersectionObserver compartilhado
│   │   ├── chrome.tsx             # assinatura no console, relógio local
│   │   └── icon.tsx               # SVGs inline, sem dependência
│   └── site.config.ts        # ← TODA a sua configuração
├── public/
│   ├── img/                  # background.jpg · icon.png
│   └── audio/                # ambient.mp3
├── next.config.ts
└── vercel.json
```

---

## 6. Notas técnicas

- **Fontes self-hosted.** Geist via `next/font` — nenhuma requisição ao Google
  em runtime, sem FOUT, sem layout shift.
- **Áudio e política de autoplay.** Navegador bloqueia autoplay audível. A faixa
  inicia muda (permitido) e sobe com fade no primeiro clique/tecla/scroll. O fade
  é feito num `GainNode` do Web Audio, não no `.volume` — rampa limpa, sem
  estalo. Pausa quando a aba vai pro background.
- **Sem biblioteca de animação.** Reveal, aurora, marquee e equalizer são CSS +
  um `IntersectionObserver` compartilhado. First load JS: ~106 kB.
- **Degradação sem JS.** `<noscript>` em `layout.tsx` revela todo o conteúdo; a
  página nunca fica em branco.
- **Acessibilidade.** `prefers-reduced-motion` desliga todas as animações;
  foco visível; `aria-label` nos controles; contraste checado sobre a foto.
- **Segurança.** `next@15.5.29` — versão com a correção do CVE-2025-66478. Não
  volta para a 15.1.x.

obs:apenas base se quiser modificar para seu Portifólio 
