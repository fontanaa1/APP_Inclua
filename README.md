# ♿🏋️‍♂️ INCLUA

### Tecnologia, acessibilidade e inclusão para aproximar pessoas com deficiência física de academias mais acessíveis e seguras.

> **"Treinar com segurança é treinar para todos!"**

* **Status do Projeto:** Concluido — Projeto de Conclusão de Curso (PCC)
* **Acesse:** https://app-inclua.vercel.app/

* **Equipe:** Phoenix Dev's

[Sobre o Projeto](#-sobre-o-projeto) •
[Problema & Objetivos](#-problema-identificado) •
[Público-Alvo](#-público-alvo) •
[Funcionalidades](#-funcionalidades-previstas) •
[Requisitos & Histórias](#-requisitos-e-critérios-de-qualidade) •
[Tecnologias](#-tecnologias-e-ferramentas) •
[Sprints](#-organização-do-desenvolvimento-scrum) •
[Equipe](#-equipe-e-responsabilidades) •
[Como Executar](#-como-executar)

## 📖 Sobre o Projeto

O **INCLUA** é uma plataforma de consulta e participação em desenvolvimento pelo grupo **Phoenix Dev's**. Seu propósito é facilitar o acesso de pessoas com deficiência física a informações confiáveis sobre academias, suas condições reais de acessibilidade e a disponibilidade de equipamentos adaptados.

Além da consulta, a plataforma prevê um canal colaborativo para que usuários relatem problemas encontrados nos estabelecimentos — como acidentes, aparelhos danificados e barreiras arquitetônicas — dando visibilidade às experiências reais da comunidade e apoiando a melhoria contínua dos espaços fitness.

### O que a plataforma reúne:

* Condições de acesso e circulação nos espaços internos e externos;

* Existência de rampas, elevadores, banheiros e vestiários acessíveis;

* Disponibilidade e características de equipamentos adaptados;

* Localização geográfica, fotos e informações detalhadas das academias;

* Relatos enviados pelos usuários sobre situações de risco, manutenção e acessibilidade.

> **Importante:** As funcionalidades descritas neste documento representam a proposta e o escopo planejado do projeto. Sua disponibilidade dependerá da implementação e validação ao longo das Sprints.

## 🔍 Problema Identificado

Pessoas com deficiência física enfrentam diversos obstáculos ao procurar e utilizar academias convencionais. As principais barreiras mapeadas pelo projeto dividem-se em quatro eixos:

| Eixo | Principais Barreiras Enfrentadas | 
| ----- | ----- | 
| **♿ Acessibilidade Física** | Ausência ou inadequação de rampas e elevadores; portas e corredores estreitos; falta de banheiros e vestiários adaptados; obstáculos entre equipamentos. | 
| **🏋️ Equipamentos e Prática** | Baixa disponibilidade de aparelhos adaptados; máquinas que não atendem diferentes corpos; falta de orientações claras sobre condições de uso. | 
| **ℹ️ Informação Insuficiente** | Dificuldade para descobrir quais academias têm estrutura acessível; ausência de fotos reais; dificuldade para comparar locais antes da visita. | 
| **⚠️ Segurança e Manutenção** | Aparelhos danificados ou instáveis; falta de manutenção identificável; situações de risco e acidentes sem canal ágil de comunicação. | 

## 🎯 Objetivos

### Objetivo Geral

Desenvolver uma plataforma que facilite o acesso de pessoas com deficiência física a informações sobre academias e suas condições de acessibilidade, promovendo **autonomia, inclusão e segurança**.

### Objetivos Específicos

* Reunir e organizar informações detalhadas sobre a acessibilidade física das academias;

* Facilitar a localização e a pesquisa de estabelecimentos por proximidade e filtros específicos;

* Permitir a consulta clara sobre a disponibilidade de equipamentos adaptados;

* Possibilitar o registro responsável de problemas, reclamações e situações de risco;

* Garantir acessibilidade digital e usabilidade desde a concepção da interface;

* Proteger os dados pessoais e a privacidade dos usuários conforme a LGPD.

## 👥 Público-Alvo

* **Público Principal:** Pessoas com deficiência física ou mobilidade reduzida que desejam praticar atividades físicas e precisam consultar condições de acessibilidade antes de escolher uma academia.

* **Públicos Secundários:**

  * Responsáveis, familiares ou acompanhantes que auxiliam na busca;

  * Pessoas interessadas em apoiar e conhecer espaços fitness inclusivos;

  * Academias e gestores que desejam divulgar com transparência sua estrutura acessível;

  * Usuários frequentadores que queiram reportar problemas de segurança ou sugerir melhorias.

## ✨ Funcionalidades Previstas

### 1. 🔐 Cadastro e Autenticação

* Cadastro de usuários com validação de dados e permissões por perfil;

* Login com e-mail e senha ou autenticação integrada via **Google OAuth**;

* Recuperação de senha, manutenção segura da sessão e mensagens claras de feedback.

### 2. 🔎 Pesquisa de Academias

* Busca inteligente por nome, localização ou filtros de acessibilidade;

* Consulta completa do perfil dos estabelecimentos e disponibilidade de aparelhos adaptados.

### 3. 🗺️ Mapa e Localização

* Mapa interativo para localização de academias próximas ao usuário;

* Exibição de estabelecimentos cadastrados com dados conferidos conforme os critérios de qualidade do projeto.

### 4. ♿ Informações de Acessibilidade

* Detalhamento estrutural de cada academia: rampas, elevadores, largura de circulação, banheiros/vestiários adaptados, aparelhos inclusivos, fotos e descrições reais.

### 5. 🪪 Perfil do Usuário

* Gestão das informações necessárias para uso da plataforma, respeitando o princípio da minimização de dados (coleta apenas do que é essencial).

### 6. 📢 Relatos de Problemas e Reclamações

Canal participativo para registrar ocorrências nas academias nas seguintes categorias:

* **Acidentes e situações de risco** (quedas, lesões ou ocorrências no espaço);

* **Aparelhos danificados** (equipamentos quebrados, instáveis ou com defeito);

* **Falta de manutenção** (problemas de conservação que comprometem o uso);

* **Barreiras de acessibilidade** (rampas inadequadas, falta de adaptações ou obstruções);

* **Problemas de atendimento** (falhas no atendimento inclusivo).

**Fluxo de envio:** Selecionar academia ➔ Escolher categoria ➔ Descrever o ocorrido ➔ Anexar imagens (opcional) ➔ Enviar e acompanhar status.

> *Nota de responsabilidade:* O envio de um relato representa a percepção do usuário e passa por critérios de moderação, não constituindo comprovação automática.

## 📋 Requisitos e Critérios de Qualidade

### Requisitos Funcionais (RF)

* Permitir cadastro, login (e-mail/senha e Google) e recuperação de senha;

* Disponibilizar pesquisa e consulta de academias no mapa;

* Apresentar informações detalhadas de acessibilidade e equipamentos adaptados;

* Permitir o envio e a consulta de relatos de problemas conforme as regras do sistema.

### Requisitos Não Funcionais (RNF)

* **Acessibilidade:** Interface planejada com semântica, contraste e navegação acessível;

* **Usabilidade:** Navegação intuitiva, linguagem clara e organização consistente;

* **Responsividade:** Adaptação fluida para dispositivos móveis, tablets e desktops;

* **Segurança & Privacidade:** Proteção de contas, sessões e conformidade com a **LGPD**;

* **Confiabilidade & Manutenibilidade:** Tratamento adequado de erros e código bem documentado.

## 📖 Histórias de Usuário

### História `#7` — Autenticação segura e acessível na plataforma INCLUA

> **Como** pessoa usuária da plataforma INCLUA, incluindo alunos, pessoas com deficiência e demais públicos que desejam utilizar os serviços da academia,
> **quero** realizar meu cadastro e login por e-mail e senha ou por minha conta Google, contando também com recuperação de senha,
> **para que** eu possa acessar a plataforma de maneira simples, segura e inclusiva.

* **Critérios de aceitação:** Exibição da tela inicial e direcionamento à autenticação; login com Google; login com e-mail e senha; cadastro de novos usuários; recuperação de senha; acessibilidade dos elementos de autenticação; persistência e segurança da sessão.

### História `#15` — Acesso seguro e inclusivo às academias para pessoas com deficiência física

> Orienta a proposta central do **INCLUA**: facilitar o acesso a informações confiáveis sobre academias, acessibilidade física e equipamentos adaptados para pessoas com deficiência física, promovendo escolha autônoma e segura.

## 🛠️ Tecnologias e Ferramentas

| Tecnologia / Ferramenta | Finalidade Prevista | 
| ----- | ----- | 
| **Git & GitHub** | Controle de versão, pull requests e colaboração em equipe | 
| **Supabase** | Autenticação de usuários e banco de dados | 
| **Google OAuth** | Autenticação rápida e segura com conta Google | 
| **Figma** | Prototipação de telas, fluxos e planejamento visual | 
| **Frontend (Web)** | Desenvolvimento das interfaces responsivas e acessíveis | 

*(Nota: Esta tabela é atualizada continuamente conforme as tecnologias são integradas e validadas nas Sprints).*

## 🔄 Organização do Desenvolvimento (Scrum)

O desenvolvimento do **INCLUA** pelo grupo **Phoenix Dev's** é estruturado em Sprints incrementais:

* **Sprint 01 — Concepção, descoberta e estruturação da ideia**

  * *Meta:* Estruturar a ideia central do INCLUA e compreender o problema de pesquisa.

  * *Entregas:* Tema e delimitação, justificativa, objetivos, stakeholders, público-alvo, personas, análise de similares e escopo inicial.

* **Sprint 02 — Requisitos, análise e planejamento da solução**

  * *Meta:* Transformar as descobertas da Sprint 1 em especificações técnicas claras.

  * *Entregas:* Requisitos funcionais e não funcionais, regras de negócio, casos de uso, fluxos de navegação, requisitos de acessibilidade, modelagem de dados e protótipos.

* **Sprint 03 — Desenvolvimento e implementação da solução**

  * *Meta:* Transformar requisitos e protótipos em um sistema funcional.

  * *Entregas:* Interfaces acessíveis, autenticação (e-mail/Google), integração com Supabase, pesquisa e mapa de academias, registro de relatos e bateria de testes.

## 👨‍💻👩‍💻 Equipe e Responsabilidades — Phoenix Dev's

| Integrante | Papel e Responsabilidades Registradas | 
| ----- | ----- | 
| **Isabella Rosa** | Planejamento estratégico, organização ágil e criação da Sprint 01 | 
| **Kemmily de Sousa Carvalho** | Elaboração das descrições de tarefas, levantamento de requisitos e critérios de acessibilidade | 
| **Felipe** | Participação nas pesquisas, análise de produto e atividades de desenvolvimento | 
| **Lorena Fontana Souza** | Estruturação documental, pesquisa UX/PcD, definição de personas/perfis e planejamento da solução | 

## 🚀 Como Executar

1. **Clone o repositório:**

   ```
   git clone https://github.com/phoenix-devs/inclua.git
   cd inclua
   
   ```

2. **Instale as dependências:**

   ```
   npm install
   
   ```

3. **Configure as variáveis de ambiente (veja seção abaixo) e inicie o servidor:**

   ```
   npm run dev
   
   ```

## 🔐 Configuração de Ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example` (nunca envie credenciais reais para o GitHub):

```
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase

```

## 📁 Estrutura Sugerida do Projeto

```
INCLUA/
├── public/                 # Arquivos públicos e ícones
├── src/
│   ├── assets/             # Imagens e recursos visuais
│   ├── components/         # Componentes reutilizáveis e acessíveis
│   ├── pages/              # Páginas da aplicação (Auth, Mapa, Perfil, Relatos)
│   ├── services/           # Integração com Supabase e APIs externas
│   ├── styles/             # Estilos globais e temas de alto contraste
│   ├── hooks/              # Hooks customizados
│   └── App                 # Componente raiz e rotas
├── documentacao/           # Artefatos do PCC (Personas, Requisitos, Levantamento PcD)
├── .env.example            # Modelo de variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Documentação principal do repositório

```

## 🛡️ Segurança, Privacidade e Limitações

* **Proteção de Dados (LGPD):** Coleta mínima de dados pessoais, autenticação segura, controle de permissões por perfil e cuidado no armazenamento de imagens anexadas.

* **Transparência e Cuidados:** A plataforma tem caráter informativo e colaborativo; o cadastro de um recurso pela academia não substitui laudos técnicos oficiais, e relatos de usuários passam por moderação antes de qualquer conclusão.

## 📌 Próximas Etapas (Roadmap)

* \[x\] Estruturar ideia, público-alvo, personas e levantamento de necessidades PcD

* \[ \] Consolidar requisitos funcionais, não funcionais e protótipos de alta fidelidade

* \[ \] Validar modelagem do banco de dados no Supabase

* \[ \] Implementar autenticação completa (E-mail/Senha e Google OAuth)

* \[ \] Desenvolver pesquisa, mapa interativo e visualização de acessibilidade das academias

* \[ \] Implementar módulo de relatos de problemas e reclamações

* \[ \] Realizar testes de usabilidade, responsividade e acessibilidade (teclado/leitores de tela)

## 🤝 Contribuição

O desenvolvimento segue o fluxo Kanban do grupo **Phoenix Dev's**:

1. Verifique a tarefa atribuída no quadro da Sprint;

2. Crie uma branch ou mantenha as alterações focadas no escopo da tarefa;

3. Utilize mensagens de commit claras e objetivas;

4. Abra um **Pull Request** e solicite revisão de outro integrante da equipe;

5. Atualize o status no Kanban com as evidências da entrega.

## 📄 Licença

Projeto acadêmico em desenvolvimento no contexto do **PCC (Projeto de Conclusão de Curso)** pela equipe **Phoenix Dev's**. 
