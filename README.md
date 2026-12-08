# EducaMov 6 — Movimento e Aprendizagem

Aplicativo educativo de Educação Física para estudante do 6º ano do Ensino Fundamental, direcionado à preparação para a prova de recuperação dos capítulos 7 a 12.

## O que já está incluído

- Caderno de estudos com os seis capítulos do resumo fornecido.
- Revisão geral de diferenças, conceitos, nomes e datas.
- Banco local de 60 questões (distribuição 10 / 10 / 9 / 11 / 10 / 10).
- Quiz principal com perguntas embaralhadas, níveis Fácil/Normal/Difícil, cronômetro, vidas, dicas e opção de pular.
- Jogos: verdadeiro ou falso, memória, associar pergunta e resposta, relacionar colunas, caça-palavras (seleção das palavras) e palavras cruzadas (pistas e respostas).
- Salvamento local do progresso.
- Interface responsiva, identidade Creme Mármore `#E9E0D0`, Marrom Ganache `#4B342A` e Verde Kelly `#4C9A2A`.
- PWA e configuração Capacitor para Android.

## Executar localmente

Requer Node.js 22+.

```bash
npm install
npm run verify
npm run dev
```

## Gerar build web

```bash
npm run build
```

## Gerar APK Android

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

O APK debug será criado em `android/app/build/outputs/apk/debug/app-debug.apk`.

Também é possível executar o workflow **Build EducaMov 6 Android APK** em GitHub Actions (aba Actions). O artefato gerado é disponibilizado por 14 dias.

## Instalação como PWA

Publique a pasta de build `dist/` em um host HTTPS. O manifesto e o service worker permitem adicionar o app à tela inicial e armazenar recursos locais. O texto e os jogos são embarcados no bundle.

## Observações

- O conteúdo didático e as perguntas foram baseados no resumo enviado para a recuperação.
- O ícone aprovado foi aplicado aos recursos principais do app e ao launcher. As variações adaptativas/monocromáticas são derivadas para atender ao Android.
- O projeto usa uma estrutura inspirada no CiênciasMica, mas tem código, identidade e conteúdo próprios.
- A compilação em Actions e o teste em aparelho físico ainda precisam ser validados após o primeiro push.
