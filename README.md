# AlumiCalc 2027

Página de apresentação da versão 2027 do AlumiCalc, com cálculos 10x mais rápidos e migração de Access para SQLite.

Site: https://djalmirribeiro.github.io/alumicalc-2027/

## Conteúdo

- Vídeo local de demonstração dos cálculos, com controles e carregamento de metadados.
- Capturas das novidades com ampliação em janela acessível pelo teclado (Escape para fechar).
- Botões de atualização para o mesmo WhatsApp da apresentação de 2026, com mensagem referente a 2027.
- Layout responsivo, sem dependências externas, rastreadores ou etapa de compilação.

## Visualizar localmente

Execute `python -m http.server 8080` nesta pasta e abra http://localhost:8080.

## Publicação

GitHub Pages configurado para publicar a raiz da branch `main`. Para atualizar:

```sh
git add .
git commit -m "Atualiza apresentação AlumiCalc 2027"
git push origin main
```

As imagens e o vídeo fornecidos estão em `assets/`. A descrição das novidades foi baseada em `funcionalidades.jpeg`, sem publicar a anotação manuscrita.
