// Roda depois do `ng build`: gera o 404.html e o sitemap.xml a partir das páginas pré-renderizadas
// e acerta o endereço do sitemap no robots.txt.
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// Domínio do site: o `site` de src/app/core/empresa.ts
const empresa = readFileSync('src/app/core/empresa.ts', 'utf8');
const SITE = /site:\s*'([^']+)'/.exec(empresa)?.[1]?.replace(/\/$/, '');
if (!SITE) throw new Error('Não achei o `site` em src/app/core/empresa.ts.');

// Pasta do build: dist/<nome do projeto em angular.json>/browser
const projeto = Object.keys(JSON.parse(readFileSync('angular.json', 'utf8')).projects)[0];
const PASTA = join('dist', projeto, 'browser');

// Endereço que não existe abre o app no navegador, que mostra a página de não encontrado
copyFileSync(join(PASTA, 'index.csr.html'), join(PASTA, '404.html'));

/** Pastas que têm index.html, cada uma é uma página: '' (início), 'sobre', 'loja/produto/12'... */
function paginas(pasta) {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const caminho = join(pasta, item.name);
    if (item.isDirectory()) return paginas(caminho);
    if (item.name !== 'index.html') return [];
    return [relative(PASTA, pasta).split(sep).join('/')];
  });
}

const enderecos = paginas(PASTA)
  .sort(
    (a, b) =>
      a.split('/').length - b.split('/').length || a.localeCompare(b, 'pt-BR', { numeric: true }),
  )
  .map((pagina) => `  <url><loc>${SITE}/${pagina}</loc></url>`);

writeFileSync(
  join(PASTA, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${enderecos.join('\n')}\n</urlset>\n`,
);

const robots = join(PASTA, 'robots.txt');
if (existsSync(robots)) {
  const texto = readFileSync(robots, 'utf8').replace(/^Sitemap:.*$/m, `Sitemap: ${SITE}/sitemap.xml`);
  writeFileSync(robots, texto);
}

console.log(`404.html e sitemap.xml gerados (${enderecos.length} páginas).`);
