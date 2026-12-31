# TeamFlow: gestão de colaboradores

Cadastro, listagem, busca, edição e exclusão de colaboradores, com formulário em etapas. Feito com React, TypeScript, Material UI e Firebase (Firestore).

O projeto nasceu de um desafio técnico de frontend e foi ampliado para o portfólio.

**Demonstração:** https://teamflow-cadastro.netlify.app (para só olhar, clique em **Entrar como demonstração**).



Requer Node.js 22.18 ou mais recente.

1. `npm install`
2. No [console do Firebase](https://console.firebase.google.com), crie um projeto, adicione um app Web e crie o banco Firestore.
3. Na aba **Regras** do Firestore, cole o conteúdo de `firestore.rules` e publique.
4. Em **Authentication → Método de login**, ative **E-mail/senha** e crie, na aba **Usuários**, a conta `demo@teamflow.com` com a senha `teamflow123`.
5. Copie `.env.example` para `.env.local` e preencha com a configuração do app Web.
6. `npm run dev` e abra o endereço mostrado no terminal.

## Comandos

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | servidor de desenvolvimento |
| `npm test` | testes das validações |
| `npm run build` | verificação de tipos e build de produção |

## Deploy no Netlify

Importe o repositório e cadastre as quatro variáveis de `.env.example` antes do primeiro deploy. O `netlify.toml` já define o build e as rotas.

## Contas

Qualquer pessoa pode criar uma conta com e-mail e senha, e cada conta vê apenas os próprios colaboradores.

Para só olhar o projeto, use o botão **Entrar como demonstração** (`demo@teamflow.com` / `teamflow123`). Essa conta é compartilhada entre os visitantes: use apenas dados fictícios.
