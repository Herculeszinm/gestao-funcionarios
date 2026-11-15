# Gestão de Funcionários

Sistema de cadastro de funcionários de uma startup de tecnologia, feito com HTML, CSS, JavaScript puro e Bootstrap 5.

## Arquivos

- `index.html` – estrutura da página
- `style.css` – estilos próprios
- `script.js` – classe `Funcionario`, CRUD e relatórios

## Como rodar com Docker

```bash
docker compose up -d --build
```

Abra http://localhost:8080

Para parar: `docker compose down`

## Versionamento

```bash
git init
git add .
git commit -m "Sistema de gestão de funcionários"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/gestao-funcionarios.git
git push -u origin main
```
