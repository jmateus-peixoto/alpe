# Alpe

Protótipo demonstrativo de um painel para personal trainers e de um aplicativo de treinos para alunos. Os cadastros, avaliações e cobranças são fictícios.

## Apresentar a demonstração

Na pasta do projeto, execute `python3 -m http.server 8000` e abra [a demonstração local](http://localhost:8000/). Escolha **Personal** ou **Aluno** e clique em **Usar conta de demonstração**. Para digitar as credenciais, use uma das contas abaixo.

| Perfil | E-mail | Senha de demonstração |
| --- | --- | --- |
| Personal · Camila Rocha | personal@example.com | 123456 |
| Aluna · Mariana Costa | mariana@example.com | 123456 |

No painel de Camila, abra **Financeiro** para mostrar o calendário de vencimentos ou **Indicações** para compartilhar um item. Entre como Mariana para ver o treino, o histórico de evolução e as indicações destinadas a ela. Nos dois perfis, **Perfil → Sair da conta** volta à tela de acesso.

As alterações ficam no navegador. Uma janela privativa nova inicia uma demonstração limpa, com datas relativas à primeira visita. O login é uma simulação local para apresentações com dados fictícios.

## Instalar no celular

Abra a demonstração por HTTPS. No iPhone, use **Compartilhar → Adicionar à Tela de Início** no Safari e, se aparecer, ative **Abrir como App da Web**. No Android, abra o menu do Chrome e escolha **Instalar** na opção de adicionar aplicativos à tela inicial. Abra o ícone criado para usar a navegação do aplicativo. No painel do personal, **Mais** reúne as demais áreas, incluindo Financeiro e Perfil.
