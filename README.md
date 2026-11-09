# Sistema de Gestão de Funcionários

CRUD de funcionários em HTML + JavaScript puro, com relatórios usando
`filter`, `map`, `reduce` e `Set`.

## Como rodar (Docker)

```bash
docker compose up --build
```

Acesse http://localhost:8080

## Estrutura

- `index.html`: formulário, tabela e área de relatórios
- `Funcionario.js`: classe `Funcionario` (construtor, get/set, toString)
- `script.js`: eventos, CRUD, arrow functions e relatórios
- `Dockerfile` / `docker-compose.yml`: ambiente de desenvolvimento

## Versionamento

```bash
git init
git add .
git commit -m "feat: sistema de gestão de funcionários"
git branch -M main
git remote add origin <URL_DO_REPOSITORIO>
git push -u origin main
```
