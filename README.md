<p align="center">
  <img src="public/og-image.png" width="600" alt="Página inicial do template com a marca de exemplo Ateliê Aurora" />
</p>

<h1 align="center">Landing page template</h1>

<p align="center">
  Template de site institucional com loja opcional, em Angular e Tailwind, pronto para hospedagem estática.
</p>

## O que é

Um site de pequena empresa em português, com as páginas que quase todo negócio precisa e uma loja que monta o pedido e manda pelo WhatsApp. Não tem servidor nem banco de dados: o build gera HTML estático de cada página, bom para SEO e para hospedar de graça (Vercel, Netlify, GitHub Pages, Cloudflare Pages ou qualquer hospedagem de arquivos).

A marca do exemplo, **Ateliê Aurora**, é inventada. Textos, logo, contatos e produtos são fictícios, e as imagens são SVGs feitos para o template.

- **Páginas:** início, sobre, dúvidas, contato e página não encontrada (404).
- **Loja (opcional):** catálogo num arquivo JSON, busca sem diferenciar acentos, filtros por categoria, marca, preço, promoção e estoque (todos na URL), ordenação, página de cada produto, carrinho salvo no navegador e pedido enviado numa mensagem pelo WhatsApp.
- **Contato:** formulário que abre o WhatsApp com a mensagem escrita.
- **SEO:** páginas pré-renderizadas (inclusive cada produto), título e descrição por página, Open Graph, `sitemap.xml`, `robots.txt`, `llms.txt` e imagem de compartilhamento gerada por script.
- **Acessibilidade:** navegação por teclado, menu e carrinho em `<dialog>` nativo, regras de acessibilidade do angular-eslint e animações desligadas para quem pede menos movimento.

## Tecnologias

Angular 22 (componentes standalone, signals, pré-renderização com `@angular/ssr`), Tailwind CSS 4, fontes pelo Fontsource, ESLint (angular-eslint), Prettier e pnpm.

## Como rodar

Precisa do Node 22 ou mais novo e do pnpm (`corepack enable` instala a versão do `package.json`).

```bash
pnpm install
pnpm dev
```

O site abre em http://localhost:4200.

| Comando         | O que faz                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------- |
| `pnpm dev`      | Servidor de desenvolvimento, com recarga automática.                                         |
| `pnpm build`    | Gera o site em `dist/<projeto>/browser`, com o `404.html`, o `sitemap.xml` e o `robots.txt`. |
| `pnpm check`    | Confere a formatação, roda o lint e faz o build. Rode antes de publicar.                     |
| `pnpm format`   | Formata o código com o Prettier.                                                             |
| `pnpm og-image` | Gera de novo a imagem de compartilhamento (`public/og-image.png`).                           |

Para publicar, aponte a hospedagem para a pasta `dist/landing-page-template/browser` (o nome muda se você renomear o projeto no `angular.json`) e use `pnpm build` como comando de build. Endereço que não existe cai no `404.html`, que abre o app e mostra a página de não encontrado.

## Como personalizar a marca

Quase tudo o que muda de uma empresa para outra fica em dois arquivos: o bloco **MARCA** de `src/styles.css` e o `src/app/core/empresa.ts`.

### Cores

No topo de `src/styles.css`, o bloco `1. MARCA` tem as cores da empresa:

| Variável                                | Onde aparece                                            |
| --------------------------------------- | ------------------------------------------------------- |
| `--marca`, `--marca-escura`             | Botões, títulos, cabeçalho da loja e as seções escuras. |
| `--suave`, `--suave-forte`              | Fundos claros de seção, bordas e seleção de texto.      |
| `--destaque`                            | Palavras em destaque, números, descontos.               |
| `--detalhe`                             | O símbolo da marca nos rótulos e enfeites.              |
| `--fundo`, `--texto`                    | Fundo da página e cor do texto.                         |
| `--texto-suave`, `--texto-suave-escuro` | Texto secundário no fundo claro e nas seções escuras.   |

Logo abaixo, a camada `2. Tokens de uso comum` (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--input`, `--ring`) liga essas cores aos componentes. Em geral ela não precisa mudar.

A classe `.secao-escura` num elemento inverte os tokens dentro dele: fundo na cor da marca, texto claro e botões claros. O rodapé, a faixa rolante do início e a faixa de atendimento no fim das páginas usam essa classe.

No código, use as cores pelo Tailwind: `bg-marca`, `text-destaque`, `bg-suave`, `border-suave-forte`, ou os tokens (`bg-primary`, `text-muted-foreground`...), que se adaptam às seções escuras.

Também em `src/index.html`, troque o `theme-color` pela sua `--marca`.

### Cantos e símbolo

- `--radius`: cantos dos cartões e campos.
- `--radius-botao`: `9999px` deixa os botões redondos; `0.5rem`, quase quadrados.
- `--simbolo`: a forma do marcador usado nos rótulos de seção, no menu e nos enfeites. Aceita qualquer valor de `clip-path`: `circle(50%)` para uma bolinha, `inset(0 round 2px)` para um quadrado, um `polygon(...)` para outra forma. A cor vem de `--detalhe`.

### Fontes

As fontes vêm do [Fontsource](https://fontsource.org). Para trocar:

1. Instale a nova fonte, por exemplo `pnpm add @fontsource-variable/inter`.
2. No topo de `src/styles.css`, troque os `@import` das fontes (e remova o pacote antigo do `package.json`).
3. No bloco MARCA, troque os nomes em `--fonte-texto` (texto corrido) e `--fonte-titulo` (títulos `h1` a `h3`). O nome de cada fonte está na página dela no Fontsource (fontes variáveis terminam em `Variable`).
4. Em `scripts/og-image.html`, aponte os `@font-face` para os arquivos `.woff2` da nova fonte, em `node_modules/@fontsource-variable/<fonte>/files/`.

### Logo e ícones

- `public/logo.svg` tem os dois desenhos da logo como `<symbol>`: `#monograma` (versão compacta, no cabeçalho) e `#emblema` (versão completa, no rodapé e como marca-d'água). Troque os desenhos mantendo os ids e acerte o `viewBox` de cada um em `src/app/shared/ui/logo/logo.html`. Os desenhos usam `currentColor`, então pegam a cor do texto em volta.
- `public/favicon.svg` é o ícone da aba.
- `public/og-image.png` é a imagem de compartilhamento nas redes, com 1200 × 630. Edite `scripts/og-image.html` e rode `pnpm og-image` (o script procura o Chrome ou o Chromium instalado; se não achar, informe o caminho em `CHROME=/caminho/do/chrome`).

### Dados da empresa

`src/app/core/empresa.ts` tem o nome, a frase (slogan), a descrição padrão das páginas, a cidade, o domínio do site, o telefone, o WhatsApp e o Instagram. O título das páginas, o Open Graph, os links do WhatsApp, o cabeçalho e o rodapé leem daqui. O `pnpm build` também lê o `site` daqui para montar o `sitemap.xml` e a linha `Sitemap` do `robots.txt`.

Ainda precisam de ajuste manual:

- `src/index.html`: o `<title>` e o `og:site_name`, que aparecem antes do app carregar.
- `public/llms.txt`: o resumo do site para assistentes de IA.
- `package.json` e `angular.json`: o nome do projeto, se quiser renomear.

### Textos e páginas

Cada página fica em `src/app/features/<página>`, com o HTML separado dos dados: os textos repetitivos (destaques, passos, perguntas, assuntos do formulário) ficam no `<página>.data.ts`. O título e a descrição de cada página para os buscadores ficam em `src/app/app.routes.ts`. O menu do cabeçalho e do rodapé vem de `src/app/layout/navegacao.ts`.

Para criar uma página nova, crie a pasta em `features/`, adicione a rota em `app.routes.ts` e o link em `navegacao.ts`. Use `app-page-hero` no topo e `app-cta-atendimento` no fim para manter o padrão das outras.

As imagens de exemplo ficam em `public/images/exemplo`.

## Loja

O catálogo fica em `src/app/features/loja/data/catalogo.json`:

```json
{
  "categorias": [{ "id": 1, "nome": "Canecas e xícaras" }],
  "marcas": [{ "id": 1, "nome": "Aurora" }],
  "produtos": [
    {
      "id": 1,
      "nome": "Caneca Terracota 350 ml",
      "sku": "CAN-01",
      "preco": 79.9,
      "precoOriginal": 89.9,
      "foto": "/images/exemplo/caneca-terracota.svg",
      "fotos": ["/images/exemplo/caneca-terracota.svg"],
      "categoriaId": 1,
      "marcaId": 2,
      "estoque": 12,
      "kit": false,
      "descricao": "Caneca de cerâmica torneada à mão."
    }
  ]
}
```

- `preco` é o preço atual. `0` mostra "Preço sob consulta" e o produto não entra no carrinho.
- `precoOriginal` é o preço sem desconto. Com ele, o produto aparece em promoção; sem promoção, use `null`.
- `estoque`: `0` marca como esgotado; `null` quando você não controla o estoque.
- `kit: true` mostra o selo "Kit".
- `fotos` é opcional; sem ela, a página do produto usa a `foto`.

O arquivo entra no pacote da loja, então funciona sem servidor. Cada produto ganha uma página pré-renderizada no build. Para buscar o catálogo de uma API, troque os dois métodos de `data/fonte-catalogo.ts` mantendo o formato de `data/modelos.ts`.

Os textos da loja (botões, avisos, mensagens do carrinho) ficam em `data/constantes.ts`, e as mensagens enviadas ao WhatsApp em `data/whatsapp-loja.ts` e `sacola/regras.ts`. O carrinho aceita até 20 produtos diferentes, respeita o estoque e confere os preços com o catálogo sempre que abre.

### Como remover a loja

1. Apague a pasta `src/app/features/loja`.
2. Em `src/app/app.routes.ts`, apague o bloco da rota `loja` (marcado com `// Loja (opcional)`).
3. Em `src/app/app.routes.server.ts`, apague o `import { lojaServerRoutes }` e a linha `...lojaServerRoutes`.
4. Em `src/app/layout/navegacao.ts`, apague o item `Loja`.
5. Em `src/styles.css`, apague o `@import './app/features/loja/loja.css'`.
6. Troque os links para a loja nas páginas. Para achar todos:

   ```bash
   grep -rn "/loja" src
   ```

   No exemplo, eles estão em `features/home/home.html` (botão do topo, "Em destaque" e "Categorias") e em `features/sobre/sobre.html` (botão "Ver a loja"). Aponte-os para `/contato` ou para o WhatsApp, ou tire as seções. Revise também os textos que falam da loja e do carrinho em `home.data.ts`, `duvidas.data.ts` e no `public/llms.txt`.

7. Rode `pnpm format` e `pnpm check`.

## Estrutura de pastas

```
├── public/                    arquivos servidos como estão
│   ├── images/exemplo/        imagens de exemplo (SVG)
│   ├── favicon.svg
│   ├── logo.svg               desenhos da logo (#monograma e #emblema)
│   ├── og-image.png           imagem de compartilhamento (gerada)
│   ├── llms.txt
│   └── robots.txt
├── scripts/
│   ├── og-image.html          fonte da imagem de compartilhamento
│   ├── og-image.mjs           gera public/og-image.png com o Chrome headless
│   └── pos-build.mjs          gera 404.html e sitemap.xml e acerta o robots.txt depois do build
└── src/
    ├── index.html
    ├── styles.css             tema: bloco MARCA, tokens e classes comuns (.btn, .campo, .folha...)
    └── app/
        ├── app.routes.ts      páginas, títulos e descrições
        ├── app.routes.server.ts   o que é pré-renderizado
        ├── core/
        │   ├── empresa.ts     dados da empresa
        │   ├── seo.ts         título, descrição e Open Graph de cada página
        │   └── whatsapp.ts    link do WhatsApp com mensagem
        ├── layout/            cabeçalho, rodapé e itens do menu (navegacao.ts)
        ├── shared/
        │   ├── directives/reveal.ts   faz os elementos surgirem ao rolar a página
        │   └── ui/            logo, ícones, eyebrow, page-hero, cta-atendimento, marquee, folha (painel lateral)
        └── features/
            ├── home/          início
            ├── sobre/
            ├── duvidas/
            ├── contato/       formulário que abre o WhatsApp
            ├── not-found/     página 404
            └── loja/          opcional
                ├── data/      catalogo.json, modelos, busca e filtros, textos, mensagens do WhatsApp
                ├── lista/     lista de produtos com filtros
                ├── detalhe/   página do produto
                ├── sacola/    carrinho
                ├── ui/        partes comuns da loja
                └── loja.css   classes usadas só na loja
```

## Licença

[MIT](LICENSE).
