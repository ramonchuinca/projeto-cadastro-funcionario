# TeamFlow: gestão de colaboradores

Cadastro, listagem, busca, edição e exclusão de colaboradores, com formulário em etapas. Feito com React, TypeScript, Material UI e Firebase (Firestore).

O projeto nasceu de um desafio técnico de frontend e foi ampliado para o portfólio.

## Como rodar

Requer Node.js 22.18 ou mais recente.

1. `npm install`
2. No [console do Firebase](https://console.firebase.google.com), crie um projeto, adicione um app Web e crie o banco Firestore.
3. Na aba **Regras** do Firestore, cole o conteúdo de `firestore.rules` e publique.
4. Copie `.env.example` para `.env.local` e preencha com a configuração do app Web.
5. `npm run dev` e abra o endereço mostrado no terminal.

## Comandos

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | servidor de desenvolvimento |
| `npm test` | testes das validações |
| `npm run build` | verificação de tipos e build de produção |

## Deploy no Netlify

Importe o repositório e cadastre as quatro variáveis de `.env.example` antes do primeiro deploy. O `netlify.toml` já define o build e as rotas.

## Limitação

Não há autenticação: qualquer pessoa com o link pode ver, cadastrar, editar e excluir colaboradores. Use apenas dados fictícios.
