# Presente de Natal para Larissa

Experiência interativa em estética **ASCII art**: árvore de Natal, três presentes, carta, hibiscos, coração e um final secreto.

## Rodar no computador

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (ex.: `http://localhost:5173`).
Como o comando usa `--host`, o terminal também mostra um endereço de rede (ex.: `http://192.168.0.10:5173`), que dá para abrir **no celular** conectado ao mesmo Wi-Fi.

## Editar os textos

Tudo fica em **`src/data/content.js`**:

| Campo | O que é |
|---|---|
| `carta.texto` | Texto completo da carta (linhas em branco viram parágrafos) |
| `carta.saudacao` / `carta.assinatura` | "Para Larissa," e a assinatura |
| `hibiscos.mensagem` | Mensagem depois que os hibiscos florescem (**ainda é placeholder**) |
| `coracao.mensagem` | Texto que surge depois da explosão do coração |
| `final.mensagem` | Mensagem do final da árvore |
| `presentes[].cores` | Cores das embalagens e das fitas |

Cores gerais e fontes: `src/styles/global.css` (variáveis no `:root`).

## Testar do zero

- Abra o site com **`?reset`** no final do endereço (ex.: `http://localhost:5173/?reset`) para zerar os presentes abertos.
- `?raw` mostra as cenas sem a conversão para ASCII (só para depuração).

## Publicar (para mandar o link para ela)

O site é publicado no **GitHub Pages** automaticamente a cada `push` na branch `main`
(arquivo `.github/workflows/deploy.yml`).

Uma única vez, no GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

O endereço fica: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

Outras opções: a pasta `dist/` (gerada com `npm run build`) funciona na Vercel ou na Netlify
(`vercel.json` e `public/_redirects` já estão prontos).

Pré-visualização em arquivo único (tudo dentro de um `index.html`):
`SINGLE=1 VITE_HASH_ROUTER=1 VITE_BASE=./ npm run build`

## Estrutura

```
src/
  ascii/      motor ASCII (cena vetorial → caracteres + bordas Sobel + brilho)
  scenes/     árvore, envelope, hibiscos e coração (desenho + timelines GSAP)
  pages/      Home, Carta, Hibiscos, Coracao (React Router)
  components/ TypeReveal (texto gradual), PageShell, botão de voltar
  context/    progresso dos presentes (localStorage) e transição ASCII entre páginas
  data/       content.js — textos editáveis
```

O progresso fica salvo no navegador. O final só aparece depois que os três presentes forem abertos, e o sistema de movimento reduzido do celular é respeitado.
