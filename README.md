**Português** · [English](https://lucaspdp.github.io/en/) · [Español](https://lucaspdp.github.io/es/)

# Portfólio

Meu site pessoal. Quem eu sou, no que trabalho e o [Zoeirômetro](https://github.com/lucaspdp/zoeirometro), em português, inglês e espanhol.

**[lucaspdp.github.io](https://lucaspdp.github.io/)**

<img src="docs/hero.webp" alt="Topo do site, com o nome sobre um campo de pontos em 3D" width="820">

## A ideia

Gosto de Socket.IO, então o site se comporta como uma conexão aberta. O fundo do topo é um campo de pontos em three.js: cada clique emite uma onda, e o que acontece na página (toque, troca de seção, cópia da saudação) aparece num log de eventos, do jeito que apareceria num `socket.on`.

O resto é tipografia grande e pouco enfeite.

<img src="docs/trabalho.webp" alt="Seção de trabalho, com a lista de sistemas" width="820">

## Feito com

- Next.js com exportação estática, uma rota por idioma
- three.js e React Three Fiber, com shader escrito à mão para o campo de pontos
- GSAP e Lenis para o scroll
- CSS Modules, sem biblioteca de componentes

## Rodando

```
npm install
npm run dev       # http://localhost:3000
npm run build     # gera ./out
npm run preview   # serve o ./out
```

## Onde mexer

| Arquivo | O que tem |
| --- | --- |
| `content/pt.ts`, `en.ts`, `es.ts` | Todo o texto. O português é a referência de tipos: faltou uma chave em outro idioma, o build reclama |
| `components/SignalField.tsx` | O campo de pontos. Os shaders ficam no topo do arquivo |
| `lib/line.ts` | O barramento que alimenta o log de eventos |
| `lib/github.ts` | Busca estrelas e linguagens do Zoeirômetro durante o build. Sem rede, usa `content/github.json` |

## Deploy

O workflow em `.github/workflows/deploy.yml` publica a cada push na `main` e refaz o site toda segunda, para os números do GitHub não ficarem velhos. Em Settings > Pages, a fonte precisa estar em "GitHub Actions".

O prefixo do caminho vem do próprio Pages, então o mesmo código serve em `usuario.github.io` e em repositório de projeto.
