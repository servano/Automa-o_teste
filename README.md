# Playwright Labs - Automação de Testes E2E

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

## 📋 Descrição do Projeto

Este projeto demonstra a implementação de testes automatizados end-to-end utilizando **Playwright** com **TypeScript**.
O projeto inclui testes para fluxos críticos de uma aplicação de e-commerce, implementando o padrão **Page Object Model** para melhor organização e manutenibilidade dos testes.

### Funcionalidades Testadas
- ✅ Fluxo de Login
- ✅ Fluxo de Compra Completo
- ✅ Navegação entre páginas
- ✅ Validação de elementos da interface

## 🛠️ Requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **Git**

## 📦 Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd playwright-labs
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Instale os browsers do Playwright
```bash
npx playwright install
```

### 4. (Opcional) Instale dependências do sistema
```bash
npx playwright install-deps
```

## 📁 Estrutura de Pastas

```
playwright-labs/
├── 📁 pages/                  # Page Objects
│   ├── CheckoutPage.ts        # Página de checkout
│   ├── InventoryPage.ts       # Página de inventário
│   └── LoginPage.ts           # Página de login
├── 📁 tests/                  # Arquivos de teste
│   ├── compra.spec.ts         # Testes de fluxo de compra
│   └── login.spec.ts          # Testes de login
├── 📁 test-results/           # Resultados dos testes
├── 📁 playwright-report/      # Relatórios HTML
├── package.json               # Dependências do projeto
├── playwright.config.ts       # Configurações do Playwright
└── README.md                  # Documentação
```

## 🚀 Scripts Comuns de Testes

Adicione os seguintes scripts ao seu [package.json](package.json):

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "test:debug": "playwright test --debug",
    "test:chrome": "playwright test --project=chromium",
    "test:firefox": "playwright test --project=firefox",
    "test:webkit": "playwright test --project=webkit",
    "report": "playwright show-report",
    "trace": "playwright show-trace"
  }
}
```

## 💻 Exemplos de Uso dos Comandos

### Execução Básica
```bash
# Executar todos os testes
npm run test

# Executar testes em modo headed (com interface gráfica)
npm run test:headed

# Executar testes com interface interativa
npm run test:ui

# Executar testes em modo debug
npm run test:debug
```

### Execução por Browser
```bash
# Executar apenas no Chrome
npm run test:chrome

# Executar apenas no Firefox
npm run test:firefox

# Executar apenas no Safari
npm run test:webkit
```

### Execução de Testes Específicos
```bash
# Executar arquivo específico
npx playwright test tests/login.spec.ts

# Executar teste específico
npx playwright test tests/compra.spec.ts -g "Deve finalizar compra com sucesso"

# Executar com filtro
npx playwright test --grep "login"
```

## 🎯 Como Rodar Diferentes Modos

### 1. Playwright UI Mode
```bash
# Interface interativa para desenvolvimento e debug
npm run test:ui
```
- Visualização em tempo real dos testes
- Debug interativo
- Inspeção de elementos
- Timeline de execução

### 2. Headed Mode
```bash
# Executar com browser visível
npm run test:headed
```
- Ver a execução dos testes em tempo real
- Útil para desenvolvimento e demonstrações

### 3. Relatórios HTML
```bash
# Gerar e visualizar relatório
npm run report
```
- Relatório detalhado com screenshots
- Timeline de execução
- Traces de erro

## 📊 Trace, Screenshot e Vídeo

### Configuração no playwright.config.ts
```typescript
use: {
  // Capturar trace apenas em falhas/retry
  trace: 'on-first-retry',
  
  // Screenshot apenas em falhas
  screenshot: 'only-on-failure',
  
  // Vídeo apenas em falhas
  video: 'retain-on-failure',
}
```

### Opções de Trace
- `'off'` - Desabilitado
- `'on'` - Sempre ativo
- `'retain-on-failure'` - Apenas em falhas
- `'on-first-retry'` - No primeiro retry

### Visualizar Traces
```bash
# Abrir trace específico
npx playwright show-trace test-results/exemplo-chromium/trace.zip
```

## ⚙️ Exemplo de playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // Timeout para ações
    actionTimeout: 10000,
    // Timeout para navegação
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // Servidor local (se necessário)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
```

## 🏆 Boas Práticas

### 1. Page Object Model
```typescript
// ✅ Boa prática - Encapsulamento
export class LoginPage {
  constructor(private page: Page) {}
  
  async fazerLogin(usuario: string, senha: string) {
    await this.page.fill('#user-name', usuario);
    await this.page.fill('#password', senha);
    await this.page.click('#login-button');
  }
}
```

### 2. Uso de Data Attributes
```typescript
// ✅ Preferir data-testid
await page.click('[data-testid="login-button"]');

// ❌ Evitar seletores frágeis
await page.click('.btn.btn-primary.login-btn');
```

### 3. Esperas Explícitas
```typescript
// ✅ Aguardar elemento estar visível
await expect(page.locator('[data-testid="success-message"]')).toBeVisible();

// ✅ Aguardar estado específico
await page.waitForLoadState('networkidle');
```

### 4. Isolamento de Testes
```typescript
// ✅ Cada teste independente
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});
```

### 5. Parametrização
```typescript
// ✅ Dados externos
const usuarios = [
  { nome: 'standard_user', senha: 'secret_sauce' },
  { nome: 'problem_user', senha: 'secret_sauce' }
];

usuarios.forEach(usuario => {
  test(`Login com ${usuario.nome}`, async ({ page }) => {
    // teste aqui
  });
});
```

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Timeout de Elementos
```typescript
// Aumentar timeout específico
await expect(page.locator('#elemento')).toBeVisible({ timeout: 30000 });

// Ou configurar globalmente no config
use: {
  actionTimeout: 15000,
}
```

#### 2. Elementos não Encontrados
```bash
# Verificar seletores com Playwright Inspector
npx playwright test --debug
```

#### 3. Falhas Intermitentes
```typescript
// Aguardar estado da rede
await page.waitForLoadState('networkidle');

// Aguardar elemento específico
await page.waitForSelector('[data-testid="elemento"]');
```

#### 4. Problemas com CI/CD
```typescript
// Configuração para CI
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 1 : undefined,
```

### Logs e Debug

```bash
# Debug verbose
DEBUG=pw:api npx playwright test

# Logs do browser
npx playwright test --headed --slowMo=1000

# Trace para análise
npx playwright test --trace on
```

### Comandos Úteis

```bash
# Verificar versão
npx playwright --version

# Atualizar browsers
npx playwright install

# Limpar cache
npx playwright clear-cache

# Verificar dependências
npx playwright install-deps
```

## 📚 Recursos Adicionais

- [Documentação Oficial Playwright](https://playwright.dev/)
- [TypeScript com Playwright](https://playwright.dev/docs/test-typescript)
- [Seletores e Locators](https://playwright.dev/docs/locators)
- [Page Object Model](https://playwright.dev/docs/pom)

## 🤝 Contribuição

1. Faça o fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença ISC. Veja o arquivo [package.json](package.json) para detalhes.

---

**Desenvolvido com ❤️ usando Playwright + TypeScript**
