# EducaMov 6 — correção de navegação, leitura, áudio e ícone

Envie este conteúdo para a raiz do repositório existente `jabesguitar/EducaMov-6`, substituindo `.github/workflows/main.yml`.

Arquivos:
- `scripts/apply-final-layout-audio.py`: corrige a navegação de estudo, cria menu lateral por tópico, ajusta a tela inicial para uma viewport e liga as trilhas/efeitos já existentes em `src/audio.ts`.
- `scripts/generate-android-icons.py`: gera os ícones Android adaptativos e PWA a partir de `design-assets/educamov-icon.png`.
- `.github/workflows/main.yml`: aplica as correções, valida, compila e gera o APK.

O emblema aprovado já está presente no repositório em `design-assets/educamov-icon.png`. Não substitua `src/content.ts`: os seis capítulos e as 60 questões são preservados.
