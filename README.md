# Rifa Beneficente — Igreja em Colina
Site estático informativo. Abra index.html ou execute `python -m http.server 8000` na pasta. GitHub Pages: publique a raiz do repositório. Sem build ou backend.

## Configuração
Em js/script.js, altere CONFIG.drawAt (ISO 8601 com -03:00) e CONFIG.extraction. Atualize também os fallbacks no HTML se alterar a data. Após a apuração, preencha result.firstPrize (string de cinco algarismos), result.winner (string de quatro algarismos) e result.publishedAt (texto da data). Mantenha null até a divulgação. O site não calcula o vencedor.

## Pendências antes da publicação
- Data de 20/12/2026, extração 06127-1 e horário previsto de 11h conferidos em 02/12/2026 no calendário da Caixa. Reconferir: https://www.caixa.gov.br/Downloads/caixa-loterias/Cronograma_12_Dezembro_2026.pdf e https://loterias.caixa.gov.br/Paginas/regras-sorteios.aspx. Cronograma sujeito a alterações.
- Critério revisado no artigo 05: resultados superiores a 1000 usam os três últimos algarismos; final 000 corresponde a 1000, inclusive 0000. Antes da publicação, confirmar a admissibilidade da alteração, formalizar a revisão e comunicar todos os participantes, pois a rifa já está em andamento. O PDF anterior precisa ser atualizado separadamente.
- Confirmar autorização prévia e conformidade do regulamento junto à Secretaria de Prêmios e Apostas do Ministério da Fazenda, inclusive informações obrigatórias de divulgação: https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/promocao-comercial/promocao-comercial/quem-pode-realizar-operacoes
- O artigo 04 mantém a redação de previsão do PDF fornecido.

## Identidade
Logo original convertida de WebP para PNG sem mudar proporções ou dimensões. Montserrat via Google Fonts, com Arial como fallback offline. Nenhuma outra imagem.
