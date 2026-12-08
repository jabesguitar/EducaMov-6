# Relatório de Testes — EducaMov 6

**Data:** 08/12/2026  
**Status:** implementação preparada; validação CI e dispositivo pendente.

| Verificação | Estado |
|---|---|
| Seis capítulos no conteúdo | Implementado; requer execução do script |
| 60 questões e distribuição | Implementado; requer validação automatizada |
| IDs únicos e quatro alternativas | Coberto por `scripts/verify-content.mjs` |
| Explicações e dicas por questão | Incluídas no banco |
| Quiz com cronômetro, vidas e dicas | Implementado no código |
| Persistência local | Implementada via localStorage |
| PWA/service worker | Configurados |
| Build web | Pendente de execução no CI |
| Build Android | Pendente de execução no CI |
| Teste em aparelho físico | Não realizado |

## Limitações conhecidas
- O caça-palavras inicial usa seleção de termos em vez de uma grade visual de letras.
- O jogo de palavras cruzadas inicial usa pistas com campos de resposta, sem cruzamento automático de células.
- O pareamento e o relacionamento funcionam como atividades de seleção e conferência, e podem receber refinamento visual/arrastar-e-soltar em lote posterior.
- As imagens didáticas por técnica/modalidade ainda não foram providenciadas; o conteúdo não usa imagens externas quebradas. O ícone e as artes de identidade são locais.
