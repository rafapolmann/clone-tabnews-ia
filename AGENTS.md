# AGENTS.md

## Escopo

Estas orientações se aplicam a todo o repositório.

## Configuração e execução

- Consulte o `README.md` para instruções de instalação e execução.
- Consulte o `package.json` para dependências, versões e scripts disponíveis.

## Convenções de desenvolvimento

- Siga as convenções do código existente nos arquivos relacionados à tarefa.
- Verifique o código antes de afirmar quais funcionalidades estão implementadas.
- Use `npm run format` para aplicar o Prettier aos arquivos do projeto
  abrangidos pela configuração de formatação.

## Validação

- Toda rota deve ter um teste E2E que faça requisições HTTP ao servidor real
  e use um banco de dados real, sem mocks de servidor ou banco.
- Execute as verificações disponíveis e pertinentes à alteração, conforme os
  scripts do `package.json`.
- Use `npm run lint` para verificar o código com o ESLint.
- Use `npm run format:check` para conferir a formatação com o Prettier.
- Informe quais verificações foram realizadas e eventuais limitações.

## Manutenção destas instruções

- Mantenha este arquivo focado em orientações duradouras e aplicáveis a todas as
  sessões. Não inclua descrições do estado atual, detalhes visuais, versões de
  dependências ou informações específicas de uma tarefa.
