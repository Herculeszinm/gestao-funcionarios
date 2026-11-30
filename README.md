
# Gestão de Funcionários

Sistema de gerenciamento de funcionários de uma startup de tecnologia desenvolvido para a atividade acadêmica EC02.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5
- Docker
- Nginx
- Git e GitHub

## Funcionalidades

- Cadastro de funcionários.
- Listagem de funcionários em tabela.
- Edição e exclusão de registros.
- Validação dos campos do formulário.
- Armazenamento dos dados em memória.

## Relatórios

- Funcionários com salário superior a R$ 5.000,00.
- Média salarial dos funcionários.
- Listagem de cargos sem repetição.
- Listagem dos nomes em letras maiúsculas.

## Estrutura dos arquivos

- `index.html` – Estrutura da interface.
- `style.css` – Estilização da página.
- `Funcionario.js` – Classe Funcionario, construtor, getters, setters e métodos.
- `script.js` – CRUD, eventos, validações e relatórios.
- `Dockerfile` – Configuração da imagem Docker.
- `docker-compose.yml` – Configuração do container.

## Como executar com Docker

É necessário possuir o Docker instalado e em execução.

No terminal, dentro da pasta do projeto, execute:

```bash
docker compose up -d --build
```

Acesse: http://localhost:8080

Para encerrar a aplicação:

```bash
docker compose down
```

## Conceitos aplicados

- Programação orientada a objetos.
- Encapsulamento com getters e setters.
- Manipulação do DOM.
- Eventos e funções anônimas.
- Arrow functions.
- Métodos filter, map e reduce.
- Uso de Set para eliminar valores repetidos.

## Repositório

https://github.com/Herculeszinm/gestao-funcionarios

## Observação

Os dados são armazenados em memória e não permanecem salvos após o recarregamento da página.

## Autor

Hércules Rezende Assunção

Ciência da Computação
