# Cypress OrangeHRM Tests

🚀 Projeto de automação de testes end-to-end com **Cypress** para a aplicação [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/).

## 📌 Status do Projeto
🔨 Em andamento — foco inicial nos testes de autenticação (login/logout).  
📈 Próximas etapas: cobertura dos módulos de **Admin** e **Controle de Ponto**.

---

## 📂 Estrutura do Projeto
cypress/
e2e/
login/ → testes de autenticação
admin/ → testes de administração (futuro)
controle-ponto/ → testes de ponto eletrônico (futuro)
fixtures/ → massa de dados para testes
support/ → comandos customizados e hooks globais

yaml
Copiar código

---

## ⚙️ Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- npm (ou yarn) configurado
- Cypress versão ^15.2.0

---

## ▶️ Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
Abra o Cypress em modo interativo:

bash
Copiar código
npm test
Execute os testes em modo headless:

bash
Copiar código
npm run cy:run
📑 Padrão de Testes
Organização por módulos (login, admin, ponto, etc).

Nomeação clara de cenários (ex: login-valid.cy.js, login-invalid.cy.js).

Uso de beforeEach para garantir isolamento de testes.

Estrutura AAA (Arrange, Act, Assert) nos testes.

🚀 Boas práticas implementadas
Uso de baseUrl no cypress.config.js → facilita manutenção.

.gitignore configurado → evita subir arquivos grandes (node_modules, vídeos, screenshots).

fixtures/ para dados dinâmicos → mantém testes limpos e reutilizáveis.

Scripts no package.json para execução simples (npm test, npm run cy:run).

📌 Roadmap
 Setup do projeto com Cypress

 Estrutura inicial de pastas (login/, admin/, controle-ponto/)

 Automação dos cenários de Login

 Relatórios de execução (Allure / Mochawesome)

 Integração com Cypress Cloud (para histórico e dashboards)

 Cobertura de Admin e Controle de Ponto

👤 Autor
Desenvolvido por Ítalo Oliveira

🔗 Perfil no GitHub

📌 Projeto criado para compor portfólio em QA Automation.