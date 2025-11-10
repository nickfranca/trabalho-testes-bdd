# Calculadora com BDD e Interface Web

Este projeto implementa uma calculadora com interface gráfica em **React + Vite (TypeScript)** e testes automatizados em **BDD (Behave + Playwright)**.  
Ele demonstra tanto o backend testado em Python quanto a simulação de interação real do usuário na interface web.

---

## 1. Backend com Behave (BDD em Python)

### Instalação
Ative o ambiente virtual e instale o Behave:

```bash
python -m venv venv
source venv/bin/activate
pip install behave
````

### Execução dos testes BDD

Na raiz do projeto (onde está `features/`):

```bash
python -m behave
```

### Resultado esperado

```
1 feature passed, 1 scenario passed, 3 steps passed
```

---

## 2. Interface Web (React + Vite + TypeScript)

### Instalação

Entre na pasta `web/`:

```bash
cd web
npm install
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```


---

## 3. Testes Automatizados da Interface (Playwright)

### Instalação

Na pasta `web/`:

```bash
npm install -D @playwright/test
npx playwright install
```

Se estiver em Linux/WSL, instale as dependências do sistema:

```bash
sudo npx playwright install-deps
```

### Execução dos testes

Em um terminal, rode a aplicação:

```bash
npm run dev
```

Em outro terminal:

```bash
npx playwright test
```

Para assistir os testes em execução:

```bash
npx playwright test --ui
```

ou

```bash
npx playwright test --headed
```

### Resultado esperado

```
4 passed (3s)
```

Os testes cobrem:

* Soma de dois números
* Subtração
* Multiplicação
* Divisão

