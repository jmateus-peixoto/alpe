# Alpe

Protótipo demonstrativo de um painel para personal trainers e de um aplicativo de treinos para alunos. Os cadastros, avaliações e cobranças são fictícios.

## Apresentar a demonstração

Na pasta do projeto, execute `npm ci` e `npm run dev` e abra o endereço local indicado pelo Wrangler. Para apresentar só o protótipo estático, execute `npm run build` e `python3 -m http.server 8000 --directory dist` e abra [a demonstração local](http://localhost:8000/). Escolha **Personal** ou **Aluno** e clique em **Usar conta de demonstração**. Para digitar as credenciais, use uma das contas abaixo.

| Perfil | E-mail | Senha de demonstração |
| --- | --- | --- |
| Personal · Jeffeter Rodrigues | personal@example.com | 123456 |
| Aluna · Mariana Costa | mariana@example.com | 123456 |

No painel do personal, abra **Financeiro** para mostrar o calendário de vencimentos ou **Indicações** para compartilhar um item. Entre como Mariana para ver o treino, o histórico de evolução e as indicações destinadas a ela. Nos dois perfis, **Perfil → Sair da conta** volta à tela de acesso.

As alterações ficam no navegador. Uma janela privativa nova inicia uma demonstração limpa, com datas relativas à primeira visita. O login é uma simulação local para apresentações com dados fictícios.

## Instalar no celular

Abra a demonstração por HTTPS. No iPhone, use **Compartilhar → Adicionar à Tela de Início** no Safari e, se aparecer, ative **Abrir como App da Web**. No Android, abra o menu do Chrome e escolha **Instalar** na opção de adicionar aplicativos à tela inicial. Abra o ícone criado para usar a navegação do aplicativo. No painel do personal, **Mais** reúne as demais áreas, incluindo Financeiro e Perfil.

## Treino e acompanhamento

### Lembrete diário de água

No perfil **Aluno**, abra **Perfil → Água por dia**, escolha um horário e toque em **Ativar lembrete**. Permita as notificações no aparelho. O formulário permite salvar outro horário ou desativar. O horário segue o fuso do aparelho no momento em que o aluno salva a preferência. No iPhone (iOS 16.4 ou posterior), abra o Alpe pela Tela de Início. A entrega depende da conexão e das configurações de notificações do telefone.

O servidor de Web Push e o PWA estão configurados para a mesma origem HTTPS. Na hospedagem estática, o formulário informa que o serviço está indisponível. Para testar o serviço localmente, com Node.js 24 e npm, execute `npm ci` e `npm run dev`. Para testar os horários, as mudanças de fuso e a assinatura Web Push, execute `npm run test:reminders`.

Para colocar o serviço no ar em uma conta Cloudflare, autentique o Wrangler com `npx wrangler login` e execute `npm run deploy`. Use o endereço HTTPS desse Worker para abrir e instalar o PWA. Cada instalação tem um agendamento persistente em um Durable Object. O alarme roda no servidor mesmo com o app fechado. O servidor guarda o destino de push, o horário e o fuso, sem precisar do nome ou das respostas do aluno. As chaves VAPID são geradas na primeira utilização e persistidas no serviço. Preserve o namespace `PUSH_IDENTITY` entre publicações para manter válidas as inscrições existentes.

### Fichas e treinos

No editor de treino, **Personalizar opções de prescrição** define as quantidades de séries, as repetições (fixas ou em faixa) e os descansos disponíveis nos seletores. Na biblioteca, as opções valem como padrão. Ao editar a ficha individual, o personal pode definir opções para aquele aluno. Em **Registrar séries**, o aluno parte da prescrição e pode ajustar a sessão e registrar a carga e as repetições realizadas. A escolha do aluno fica naquela sessão. Em **O que o aluno pode ajustar durante o treino?**, o personal libera separadamente séries, meta de repetições e descanso. Com as três opções desmarcadas, o aluno segue a prescrição e continua registrando carga e repetições realizadas em cada série. As permissões podem ser definidas no treino da biblioteca ou na ficha individual.

No primeiro acesso, o aluno preenche a **Avaliação Padrão**, com 20 perguntas em cinco etapas. Em **Alunos → Modelos de anamnese**, o personal pode criar um modelo em branco, personalizar uma cópia ou escolher o padrão dos próximos acessos. No cadastro do aluno, também pode escolher um modelo individual. Anamneses já respondidas preservam as perguntas originais. No **Perfil**, o aluno pode rever e compartilhar as respostas e consultar a estimativa de água com base no último peso informado. Use dados fictícios na apresentação.

Em **Perfil → Anamnese → Exportar anamnese em PDF**, o aluno pode baixar o documento ou escolher o WhatsApp no menu de compartilhamento do aparelho. No painel do personal, **Alunos → Histórico completo → Anamnese** permite exportar as respostas salvas nesse navegador. Para guardar um PDF recebido de outro aparelho, o personal usa **Anexar PDF recebido** nessa mesma ficha.

Em **Alunos → Histórico completo → Exportar ficha completa**, o personal gera um PDF com o cadastro, a agenda, os treinos atribuídos, as presenças, as sessões, as séries registradas, as medidas, os feedbacks, as indicações e a anamnese. Um PDF de anamnese recebido e salvo na ficha acompanha o relatório como anexo. Para enviar só um treino, use **Exportar treino em PDF** nos treinos atuais da ficha ou em **Meus treinos** no app do aluno. A exportação pela biblioteca usa a prescrição do modelo.

Durante o treino, deslize os cartões para os lados ou use as setas e os indicadores. O cronômetro inicia o descanso, **Registrar séries** abre as cargas e repetições e o balão de conversa abre o feedback. **Finalizar exercício** avança para o próximo pendente. A seta do cabeçalho permite voltar ao aplicativo. **Continuar treino** recupera o exercício, as séries e os valores digitados neste navegador. A duração exibida é a estimativa cadastrada pelo personal.

Em **Treinos → Biblioteca**, o personal organiza as rotinas por classificação, inclusive as que ainda não foram atribuídas. No editor de cada treino, pode permitir ou bloquear séries extras. A visão geral sinaliza fichas vencidas, com até sete dias de validade ou até duas sessões restantes. A renovação é individual. Os avisos do aparelho dependem de permissão e são verificados ao abrir o painel.

Em **Alunos → Gerenciar treinos**, atribua uma rotina a um dia livre ou edite os exercícios da ficha individual. O modelo da biblioteca continua disponível para os demais alunos. Uma ficha vencida aparece no início do aplicativo do aluno, com a opção de avisar o personal pelo WhatsApp. Em **Perfil**, o aluno pode ativar os avisos de vencimento neste aparelho.

O resumo financeiro da visão geral usa as cobranças do mês atual. Em **Financeiro**, é possível anexar o comprovante Pix ao registrar o recebimento ou adicioná-lo depois. O arquivo fica armazenado neste navegador.
