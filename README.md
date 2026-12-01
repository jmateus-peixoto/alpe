# Alpe

Protótipo demonstrativo de um painel para personal trainers e de um aplicativo de treinos para alunos. Os cadastros, avaliações e cobranças são fictícios.

## Apresentar a demonstração

Na pasta do projeto, execute `python3 -m http.server 8000` e abra [a demonstração local](http://localhost:8000/). Escolha **Personal** ou **Aluno** e clique em **Usar conta de demonstração**. Para digitar as credenciais, use uma das contas abaixo.

| Perfil | E-mail | Senha de demonstração |
| --- | --- | --- |
| Personal · Jeffeter Rodrigues | personal@example.com | 123456 |
| Aluna · Mariana Costa | mariana@example.com | 123456 |

No painel do personal, abra **Financeiro** para mostrar o calendário de vencimentos ou **Indicações** para compartilhar um item. Entre como Mariana para ver o treino, o histórico de evolução e as indicações destinadas a ela. Nos dois perfis, **Perfil → Sair da conta** volta à tela de acesso.

As alterações ficam no navegador. Uma janela privativa nova inicia uma demonstração limpa, com datas relativas à primeira visita. O login é uma simulação local para apresentações com dados fictícios.

## Instalar no celular

Abra a demonstração por HTTPS. No iPhone, use **Compartilhar → Adicionar à Tela de Início** no Safari e, se aparecer, ative **Abrir como App da Web**. No Android, abra o menu do Chrome e escolha **Instalar** na opção de adicionar aplicativos à tela inicial. Abra o ícone criado para usar a navegação do aplicativo. No painel do personal, **Mais** reúne as demais áreas, incluindo Financeiro e Perfil.

## Treino e acompanhamento

No primeiro acesso, o aluno preenche a **Avaliação Padrão**, com 20 perguntas em cinco etapas. Em **Alunos → Modelos de anamnese**, o personal pode criar um modelo em branco, personalizar uma cópia ou escolher o padrão dos próximos acessos. No cadastro do aluno, também pode escolher um modelo individual. Anamneses já respondidas preservam as perguntas originais. No **Perfil**, o aluno pode rever e compartilhar as respostas e consultar a estimativa de água com base no último peso informado. Use dados fictícios na apresentação.

Em **Perfil → Anamnese → Exportar anamnese em PDF**, o aluno pode baixar o documento ou escolher o WhatsApp no menu de compartilhamento do aparelho. No painel do personal, **Alunos → Histórico completo → Anamnese** permite exportar as respostas salvas nesse navegador. Para guardar um PDF recebido de outro aparelho, o personal usa **Anexar PDF recebido** nessa mesma ficha.

Em **Alunos → Histórico completo → Exportar ficha completa**, o personal gera um PDF com o cadastro, a agenda, os treinos atribuídos, as presenças, as sessões, as séries registradas, as medidas, os feedbacks, as indicações e a anamnese. Um PDF de anamnese recebido e salvo na ficha acompanha o relatório como anexo. Para enviar só um treino, use **Exportar treino em PDF** nos treinos atuais da ficha ou em **Meus treinos** no app do aluno. A exportação pela biblioteca usa a prescrição do modelo.

Durante o treino, deslize os cartões para os lados ou use as setas e os indicadores. O cronômetro inicia o descanso, **Registrar séries** abre as cargas e repetições e o balão de conversa abre o feedback. **Finalizar exercício** avança para o próximo pendente. A seta do cabeçalho permite voltar ao aplicativo. **Continuar treino** recupera o exercício, as séries e os valores digitados neste navegador. A duração exibida é a estimativa cadastrada pelo personal.

Em **Treinos → Biblioteca**, o personal organiza as rotinas por classificação, inclusive as que ainda não foram atribuídas. No editor de cada treino, pode permitir ou bloquear séries extras. A visão geral sinaliza fichas vencidas, com até sete dias de validade ou até duas sessões restantes. A renovação é individual. Os avisos do aparelho dependem de permissão e são verificados ao abrir o painel.

Em **Alunos → Gerenciar treinos**, atribua uma rotina a um dia livre ou edite os exercícios da ficha individual. O modelo da biblioteca continua disponível para os demais alunos. Uma ficha vencida aparece no início do aplicativo do aluno, com a opção de avisar o personal pelo WhatsApp. Em **Perfil**, o aluno pode ativar os avisos de vencimento neste aparelho.

O resumo financeiro da visão geral usa as cobranças do mês atual. Em **Financeiro**, é possível anexar o comprovante Pix ao registrar o recebimento ou adicioná-lo depois. O arquivo fica armazenado neste navegador.
