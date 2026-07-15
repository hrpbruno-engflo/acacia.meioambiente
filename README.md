# Acácia Assessoria e Projetos Ambientais

Site institucional estático (HTML/CSS puro), reconstruído a partir do backup do WordPress original, para hospedagem gratuita no GitHub Pages.

## Estrutura

- `index.html`, `servicos.html`, `mineracao.html`, `cursos-digitais.html`, `projetos.html` — páginas principais
- `projetos/` — páginas individuais de estudos de caso
- `assets/img` — imagens (extraídas do backup)
- `assets/css/style.css` — estilo
- `assets/js/main.js` — menu mobile

## Publicar no GitHub Pages

1. Settings → Pages → Branch: `main` → pasta `/ (root)`
2. Se usar domínio próprio, criar um arquivo `CNAME` na raiz com o domínio (ex: `acaciameioambiente.com.br`) e configurar o DNS do domínio apontando para o GitHub Pages.

## Editar conteúdo

Cada página é HTML simples — edite o texto diretamente no arquivo correspondente. Não há build step.
