### 1. Pré-requisitos

* Node.js (versão 18 ou superior)
* npm (gerenciador de pacotes do Node.js)
* Uma conta no Neon para o seu banco de dados PostgreSQL

### 2. Instalação


```bash
npm install
```
### 3. Configuração do Banco de Dados

Crie um ficheiro chamado .env na raiz do projeto e adicione a URL de conexão do seu banco de dados Neon.

```TypeScript
DATABASE_URL="sua_url_de_conexao_do_neon"
```


### 4. Migração do Banco de Dados


```bash
npx prisma migrate dev --name init_loja_convenience
```

### 5. Executando a API


```bash
npm run dev
```
