# clone-tabnews-ia

Página “Em construção” do clone do TabNews, com Next.js, App Router e JavaScript.

Consulta o total de publicações na API pública do TabNews a cada acesso e exibe
uma animação inicial com `react-confetti`, respeitando a preferência por movimento
reduzido. O conteúdo principal é enviado enquanto o contador carrega, e a biblioteca
da animação só é carregada no navegador quando ela será exibida.
A consulta exige conexão com a internet no servidor; se falhar, a página
informa que o total está temporariamente indisponível.

Requer Node.js 26. Com o nvm, execute `nvm install` na raiz do projeto para instalar e ativar a versão indicada em `.nvmrc`.

```sh
npm install
npm run dev
```

Abra http://localhost:3000 no navegador, inclusive no Windows com WSL.
Para encerrar o servidor, pressione Ctrl+C.

Para produção, execute `npm run build` e depois `npm start`.

## Status da API

Com o banco e o Next.js em execução, acesse `GET /api/v1/status`.
O campo `updated_at` traz a data e a hora em UTC no formato ISO 8601.
Em `dependencies.database`, a resposta informa a versão do PostgreSQL
(`version`), o limite de conexões do servidor (`max_connections`) e o total
de conexões abertas no banco atual (`opened_connections`), incluindo a
conexão usada pela consulta.

Quando definida, `DATABASE_URL` tem prioridade e usa SSL por padrão.
O driver respeita o parâmetro `sslmode` da URL. Para o Preview na Vercel,
use a URL de conexão do Neon. Sem a URL, configure `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`,
`POSTGRES_USER` e `POSTGRES_PASSWORD` no ambiente do servidor.

## Testes E2E

Com o Docker em execução, rode `npm test`. O comando inicia o banco local
pelo Compose, gera o build de produção e executa o Vitest com as variáveis
de `.env.development`. Os testes
iniciam o Next.js em uma porta local livre, verificam o status 200 e o título
“Em construção” na home e conferem o status 404 em uma rota inexistente.
O teste de status compara a resposta HTTP com consultas diretas ao PostgreSQL.
O servidor Next.js é encerrado ao final e o banco permanece em execução.

## Banco local

O PostgreSQL 19.0 usa Docker Compose e fica disponível em `127.0.0.1:5432`.
O arquivo `.env.development` é versionado e contém credenciais compartilhadas
exclusivas para desenvolvimento local. Não reutilize essa senha em outros ambientes.

```sh
docker compose up -d --wait database
docker compose exec database sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Saia do psql com `\q`. Para encerrar o banco, execute `docker compose down`.
O volume preserva os dados. As credenciais do arquivo são usadas na criação
inicial do banco. Alterar o arquivo depois disso não muda a senha no banco.
