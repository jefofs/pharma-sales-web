# 💊 Pharma Sales Manager - Web

> Aplicação web para gestão de visitas médicas e representantes farmacêuticos.

---

## 📌 Sobre o Projeto

O **Pharma Sales Web** é a versão web desenvolvida a partir do Pharma Sales Manager. O sistema foi projetado para otimizar a rotina de representantes da indústria farmacêutica, permitindo o agendamento, acompanhamento, edição e histórico de visitas médicas.

A aplicação conta com suporte **Offline-First**: quando não há conexão com a internet ou o backend está indisponível, os registros são armazenados localmente (`localStorage`) e sincronizados com o servidor quando a conexão é restabelecida.

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **Framework:** Next.js
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **Comunicação HTTP:** Axios

### Backend
- **Linguagem / Framework:** Java com Spring Boot
- **Arquitetura:** REST API
- **Persistência:** Spring Data JPA / Hibernate
- **Containerização:** Docker

### Banco de Dados e Infraestrutura
- **Banco de Dados:** PostgreSQL
- **Hospedagem do banco:** Supabase
- **Hospedagem do backend:** Render
- **Hospedagem do frontend:** Vercel

---

## ✨ Funcionalidades Principais

- **Autenticação:** login e gerenciamento do estado de autenticação.
- **Listagem de Visitas:** exibição das visitas cadastradas, com informações dos médicos, datas, horários, observações e materiais apresentados.
- **Busca e Filtros:** pesquisa por médico, ID ou observações, além de filtros por status.
- **Cadastro de Visitas:** formulário para agendamento de novas visitas.
- **Edição e Exclusão:** atualização de informações e status das visitas.
- **Sincronização Offline-First:** armazenamento local e sincronização com o servidor após o restabelecimento da conexão.

---

## 🌐 Aplicação em Produção

- **Frontend (Vercel):** https://pharma-sales-j5idzz0pa-f-s-jefs-projects.vercel.app/
- **Backend (Render):** https://pharma-sales-manager.onrender.com
- **Banco de Dados (Supabase):** https://syyatnxihjjdbtglbfry.supabase.co

---

## 💻 Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js 18 ou superior
- Java JDK 17 ou superior
- Docker e Docker Compose

### 1. Banco de Dados PostgreSQL via Docker

```bash
docker run --name pharma_sales_postgres \
  -e POSTGRES_DB=pharma_sales \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:latest
```

### 2. Backend (Spring Boot)

```bash
cd pharma-sales-manager/api
./mvnw spring-boot:run
```

O backend estará disponível em `http://localhost:8080`.

### 3. Frontend (Next.js)

Configure a variável de ambiente `NEXT_PUBLIC_API_URL` com a URL do backend e execute:

```bash
cd pharma-sales-web
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.

---