# 🌿 OLÍVIA APROVA — Simulador & Sala de Aula PM-SP

Uma ferramenta de mão desenvolvida para **treinar questões, revisar conteúdos e facilitar a resolução na hora da prova** do concurso da Polícia Militar do Estado de São Paulo (PM-SP), nos estilos **Vunesp** e **FGV**.

🔗 **Acesse o aplicativo ao vivo:** [https://lncloudbit.github.io/Olivia-Aprova/](https://lncloudbit.github.io/Olivia-Aprova/)

---

## 🎯 Propósito

O **Olívia Aprova** tem intuito **estritamente educativo e de incentivo aos estudos**. A ideia é oferecer um ambiente leve, rápido e acessível direto no celular para que o candidato possa praticar no intervalo do trabalho, no transporte ou em casa — mesmo sem conexão com a internet.

---

## ✨ Funcionalidades Principais

* **Simulador Personalizável:** escolha a banca (**Vunesp**, **FGV** ou **Misto**), a matéria, o tópico específico e a quantidade de questões (5, 10, 15 ou 20).
* **Questões de Matemática Dinâmicas:** geração automática de problemas variados de Regra de Três, Porcentagem, Razão e Proporção, Equações, Geometria Plana e MDC/MMC.
* **Banco de Questões por Tópico:** questões comentadas de Língua Portuguesa, Conhecimentos Gerais, Administração Pública e Noções de Informática.
* **Sala de Aula:** resumos rápidos e dicas estratégicas (*Dica da Olívia*) organizadas por matéria, com botão para praticar o tópico na hora.
* **Caderno de Erros:** registra automaticamente as questões erradas para revisão focada nos pontos que precisam de reforço.
* **Progresso e Gamificação:** sistema de XP, patente (Recruta → Cabo → Sargento → Tenente → Capitão), contagem de questões resolvidas e precisão salvos localmente no aparelho (`localStorage`).
* **Abertura em Vídeo e Modo Offline (PWA):** funciona como aplicativo instalável na tela inicial do celular, com cache inteligente em segundo plano.

---

## 🛠️ Tecnologias e Ferramentas Utilizadas

* **HTML5:** estrutura semântica da aplicação e da tela de abertura em vídeo (`intro.mp4`).
* **CSS3:** interface escura (*dark mode*) responsiva, adaptada para uso confortável no celular.
* **JavaScript (Vanilla):** lógica do simulador, embaralhamento de alternativas, geração de questões, controle de XP/erros e navegação entre abas sem recarregar a página.
* **PWA (Web App Manifest & Service Worker):** `manifest.json` e `sw.js` (estratégia *Cache-First* para arquivos essenciais e cache em segundo plano para o vídeo), permitindo uso 100% offline.
* **LocalStorage:** armazenamento local do progresso, histórico de questões vistas e caderno de erros direto no navegador do usuário.
* **GitHub & GitHub Pages:** versionamento do código e hospedagem gratuita da aplicação.

---

## 📁 Estrutura do Projeto

```text
Olivia-Aprova/
├── index.html       # Estrutura principal da aplicação e tela de abertura
├── style.css        # Estilos, tema e responsividade
├── app.js           # Banco de questões, lógica do simulador e sala de aula
├── sw.js            # Service Worker para funcionamento offline
├── manifest.json    # Configurações do PWA (ícone, nome e cores)
├── logo-olivia.jpg  # Identidade visual e ícone do aplicativo
├── intro.mp4        # Vídeo de abertura
└── README.md        # Documentação do projeto