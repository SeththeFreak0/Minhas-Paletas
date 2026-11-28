# Minhas Paletas

## Publicar no GitHub Pages
1. Crie um repositório e envie **todo o conteúdo** desta pasta para a raiz (mantendo `lang/`, `icons/` e `fonts/`).
2. Em *Settings → Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPO/` e use "Instalar app" (ou "Adicionar à Tela de Início" no iPhone).

Abrir o `index.html` com duplo clique não carrega os outros idiomas nem o modo offline.
Para testar no computador: `python3 -m http.server` e acesse `http://localhost:8000`.

## Idiomas
Português e inglês vêm embutidos. Os demais ficam em `lang/*.json` e são baixados pelo botão 🌐.
Para adicionar um: copie `lang/es.json`, traduza os valores e inclua o código em `LANGS` no `index.html`.

## Fonte
DM Mono, licença em `fonts/LICENSE.txt`.

Criado por SeththeFreak · Powered by Claude AI
