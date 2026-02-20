# Desafio de Programação: CRUD de Alunos (Delta Global)

Este repositório contém a solução para o desafio técnico de desenvolvimento Full Stack, implementando um CRUD de alunos com autenticação, conforme especificado no documento de requisitos.

## 📋 Sobre o Projeto

O objetivo é desenvolver um sistema para gerenciar informações de alunos (nome, email, telefone, endereço e foto), permitindo a criação, leitura, atualização e exclusão (CRUD) desses registros. O projeto segue uma arquitetura **RESTful**, separando claramente o Back-end (API) do Front-end.

### ✨ Funcionalidades Extras Implementadas
* **Restauração Inteligente (Soft Delete):** O sistema identifica se o usuário tentar recadastrar dados únicos (nome, e-mail, telefone) de um aluno excluído e oferece a opção de restaurar a inscrição. Caso o aluno esteja ativo, previne a duplicação.
* **Busca e Filtro em Tempo Real:** Pesquisa instantânea de alunos no Front-end sem sobrecarregar a API, utilizando variáveis de estado no React.
* **Upload e Visualização Avançada de Imagens:** Suporte a upload de fotos de perfil com envio via `FormData`, além de um efeito *Lightbox* (visualização expandida da imagem) na interface.
* **Validações Rigorosas:** Tratamento de erros detalhados vindos do Back-end com feedback em português para o usuário, além de bloqueios de máscara no Front-end (ex: telefone apenas números).

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando uma stack moderna, priorizando a organização, tipagem estática e componentização.

### Front-end
* **React:** Biblioteca para construção de interfaces interativas.
* **TypeScript:** Superset do JavaScript que adiciona tipagem estática, aumentando a segurança e escalabilidade do código.
* **Tailwind CSS:** Framework *utility-first* para estilização rápida e responsiva.
* **Axios:** Cliente HTTP para comunicação com a API.

### Back-end
* **PHP 8.1+:** Linguagem base do servidor.
* **CodeIgniter 4:** Framework PHP leve e performático utilizado para construção da API RESTful.
* **Composer:** Gerenciador de dependências do PHP.

### Banco de Dados
* **MySQL 8:** Banco de dados relacional.
* **Migrations:** Controle de versão da estrutura do banco de dados via código.
* **Seeds:** Automação para popular o banco de dados com dados iniciais de teste.

---

## 🛠️ Pré-requisitos

Para executar este projeto localmente, certifique-se de ter as seguintes ferramentas instaladas:

1.  **XAMPP** (ou ambiente similar com PHP 8.1+ e MySQL).
    * *Atenção:* É necessário habilitar a extensão `intl` no arquivo `php.ini` do seu PHP.
        * C:\xampp\php > abrir o arquivo php.ini com o bloco de notas > pesquisar por "extension=intl" e caso tiver ";" no início, remover e salvar.
2.  **Composer** (Gerenciador de dependências do PHP).
3.  **Git**.
4.  **Node.js** e **NPM** (Para o Front-end).

---

## ⚙️ Instalação e Configuração (Back-end)

Siga os passos abaixo para levantar a API e o Banco de Dados.

### 1. Clonar o Repositório

```bash
git clone https://github.com/bruno-ssilveira/projeto-delta.git
cd projeto-delta

```

### 2. Configurar o Back-end (CodeIgniter 4)

Acesse a pasta da API e instale as dependências:

```bash
cd api
composer install

```

### 3. Configurar o Banco de Dados

1. Inicie o serviço **MySQL** (via XAMPP Control Panel ou terminal).
2. Crie um banco de dados **vazio** chamado `desafio_delta`.
3. Na raiz da pasta `api`, renomeie o arquivo `env` para `.env`:
* **Windows:** `ren env .env`
* **Linux/Mac:** `mv env .env`


4. Abra o arquivo `.env` e configure suas credenciais de banco de dados e a permissão de CORS para o Front-end (geralmente o XAMPP usa usuário `root` e senha vazia) (O link da variável CORS_ORIGIN deve ser o link que seu Front-end estiver rodando.):

```ini
# .env
CI_ENVIRONMENT = development

database.default.hostname = localhost
database.default.database = desafio_delta
database.default.username = root
database.default.password = 
database.default.DBDriver = MySQLi

CORS_ORIGIN = "http://localhost:5173"

```

### 4. Executar Migrations e Seeds

O projeto utiliza Migrations para estruturar o banco e Seeds para popular dados iniciais de teste (Admin e Alunos). Execute:

```bash
php spark migrate
php spark db:seed UserSeeder

```

### 5. Iniciar o Servidor

```bash
php spark serve

```

A API estará acessível em: `http://localhost:8080`

---

## 💻 Instalação e Configuração (Front-end)

Com a API rodando, abra um **novo terminal** para iniciar a interface em React:

### 1. Acessar a pasta do Front-end
```bash
cd web
```
### 2. Instalar as dependências
```bash
npm install
```
### 3. Iniciar a aplicação
```bash
npm run dev
```

No terminal irá informar o link para acessar o front-end, possivelmente em: http://localhost:5173


---

## ✅ Como Testar o Sistema

O Seed executado no passo 4 do Back-end criou automaticamente um usuário administrador para você acessar o sistema.

1. Acesse a URL do Front-end gerada no terminal (geralmente `http://localhost:5173`).
2. Na tela inicial, realize o login utilizando as seguintes credenciais:
   * **E-mail:** `admin@admin.com`
   * **Senha:** `123456`

*(Se preferir testar a API diretamente via Postman/Insomnia, a rota de autenticação é um `POST` para `http://localhost:8080/api/login` com as mesmas credenciais).*

---

## 📂 Estrutura do Projeto

O projeto adota uma arquitetura de monorepo (múltiplas aplicações no mesmo repositório) para manter o código centralizado, mas com separação clara de domínios:

* `/api`: Contém todo o código fonte do Back-end (CodeIgniter 4).
* `/web`: Contém o código fonte do Front-end (React).

---

## 📝 Decisões de Arquitetura

* **Migrations:** Utilizadas para garantir que a estrutura do banco de dados seja replicável e versionada em qualquer ambiente de desenvolvimento ou produção.
* **Seeds:** Implementados para facilitar o setup inicial, inserindo os dados básicos necessários (como o usuário administrador) para testar a aplicação imediatamente.
* **Armazenamento de Arquivos:** As fotos de perfil não são salvas no banco de dados para evitar perda de performance e inflação de custos. Elas são gravadas fisicamente no diretório do servidor (`public/uploads`), mantendo apenas a referência (string) no banco de dados. Isso possibilita o uso eficiente de cache estático pelo navegador.
* **Soft Delete:** A exclusão de alunos não apaga o registro fisicamente de imediato, mas aplica um carimbo de data na coluna `deleted_at`. Isso protege a integridade dos dados, permite auditorias e facilita a recuperação de contas.
* **Segurança:** Utilização da biblioteca nativa de hash do PHP (`password_hash`) para criptografia forte de senhas. A API bloqueia e trata estritamente validações que porventura tentem ser burladas pelo Front-end.

---

## 🔭 Melhorias Futuras (Next Steps)

Caso o projeto fosse evoluir para um cenário de larga escala, as seguintes implementações seriam os próximos passos naturais:

1. **Paginação na API:** Implementar paginação na rota `GET /students` para suportar milhares de registros sem degradar o tempo de carregamento do Front-end.
2. **Cloud Storage:** Substituir o armazenamento local de fotos pela integração com um serviço de nuvem, como a AWS S3.
3. **Dockerização:** Criar arquivos `Dockerfile` e `docker-compose.yml` para garantir que o ambiente de desenvolvimento seja idêntico em qualquer máquina, eliminando a dependência do XAMPP.
4. **Testes Automatizados:** Implementação de testes unitários no PHP (PHPUnit) e testes de componentes no React (Jest + Testing Library).

```

```