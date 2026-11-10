/* =========================================================
   Estado da aplicação
   ========================================================= */
let funcionarios = [];
let proximoId = 1;
let idEmEdicao = null;
let relatoriosVisiveis = false;

/* =========================================================
   Exercício 3 - Funções lambda (arrow functions) para
   manipular o array de funcionários
   ========================================================= */
const buscarPorId = id => funcionarios.find(f => f.id === id);

const buscarPorNome = nome =>
  funcionarios.filter(f => f.nome.toLowerCase().includes(nome.toLowerCase()));

const removerPorId = id => {
  funcionarios = funcionarios.filter(f => f.id !== id);
};

const atualizarFuncionario = (id, dados) => {
  const f = buscarPorId(id);
  if (!f) return;
  f.nome = dados.nome;
  f.idade = dados.idade;
  f.cargo = dados.cargo;
  f.salario = dados.salario;
};

const formatarMoeda = valor =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* =========================================================
   Referências ao DOM
   ========================================================= */
const form = document.getElementById("form-funcionario");
const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const campoBusca = document.getElementById("busca");
const tabela = document.getElementById("tabela-funcionarios");
const btnRelatorios = document.getElementById("btn-relatorios");
const areaRelatorios = document.getElementById("relatorios");

const campos = {
  nome: document.getElementById("nome"),
  idade: document.getElementById("idade"),
  cargo: document.getElementById("cargo"),
  salario: document.getElementById("salario"),
};

/* =========================================================
   Renderização da tabela (Exercícios 1 e 2)

   Exercício 3 - de função anônima tradicional para arrow:

   // ANTES (função anônima tradicional):
   // botaoExcluir.onclick = function () { excluir(f.id); };
   // botaoEditar.onclick  = function () { iniciarEdicao(f.id); };

   // DEPOIS (arrow function):
   // botaoExcluir.onclick = () => excluir(f.id);
   // botaoEditar.onclick  = () => iniciarEdicao(f.id);
   ========================================================= */
function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto; // textContent evita injeção de HTML
  return td;
}

function renderizarTabela() {
  const termo = campoBusca.value.trim();
  const lista = termo ? buscarPorNome(termo) : funcionarios;

  tabela.innerHTML = "";

  lista.forEach(f => {
    const linha = document.createElement("tr");

    linha.appendChild(criarCelula(f.id));
    linha.appendChild(criarCelula(f.nome));
    linha.appendChild(criarCelula(f.idade));
    linha.appendChild(criarCelula(f.cargo));
    linha.appendChild(criarCelula(formatarMoeda(f.salario)));

    const tdAcoes = document.createElement("td");

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.onclick = () => iniciarEdicao(f.id);

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.onclick = () => excluir(f.id);

    tdAcoes.appendChild(botaoEditar);
    tdAcoes.appendChild(botaoExcluir);
    linha.appendChild(tdAcoes);

    tabela.appendChild(linha);
  });

  if (lista.length === 0) {
    const linha = document.createElement("tr");
    const td = criarCelula("Nenhum funcionário encontrado.");
    td.colSpan = 6;
    linha.appendChild(td);
    tabela.appendChild(linha);
  }
}

/* =========================================================
   Cadastro, edição e exclusão (Exercícios 1 e 2)
   ========================================================= */
const lerFormulario = () => ({
  nome: campos.nome.value.trim(),
  idade: parseInt(campos.idade.value),
  cargo: campos.cargo.value.trim(),
  salario: parseFloat(campos.salario.value),
});

/* =========================================================
   Validações (além das do HTML, por segurança)
   ========================================================= */
// Nome: começa com letra; só letras, espaços, apóstrofo, hífen e ponto
const nomeValido = nome => /^\p{L}[\p{L}' .-]*$/u.test(nome);

// Cargo: precisa ter pelo menos uma letra (aceita "Analista N1", rejeita "123")
const cargoValido = cargo => /\p{L}/u.test(cargo);

function sairDoModoEdicao() {
  idEmEdicao = null;
  tituloForm.textContent = "Cadastrar funcionário";
  btnSalvar.textContent = "Cadastrar";
  btnCancelar.hidden = true;
  form.reset();
}

function iniciarEdicao(id) {
  const f = buscarPorId(id);
  if (!f) return;

  idEmEdicao = id;
  campos.nome.value = f.nome;
  campos.idade.value = f.idade;
  campos.cargo.value = f.cargo;
  campos.salario.value = f.salario;

  tituloForm.textContent = `Editando funcionário #${id}`;
  btnSalvar.textContent = "Salvar alterações";
  btnCancelar.hidden = false;
  campos.nome.focus();
}

function excluir(id) {
  const f = buscarPorId(id);
  if (!f) return;

  if (!confirm(`Excluir o funcionário "${f.nome}"?`)) return;

  removerPorId(id);

  // Se estava editando justamente este funcionário, cancela a edição
  if (idEmEdicao === id) sairDoModoEdicao();

  atualizarTela();
}

// Evento de envio do formulário (função anônima / arrow no evento)
form.addEventListener("submit", evento => {
  evento.preventDefault();
  const dados = lerFormulario();

  if (!nomeValido(dados.nome)) {
    alert("Nome inválido: use apenas letras, espaços, apóstrofo, hífen ou ponto (sem números).");
    campos.nome.focus();
    return;
  }

  if (!cargoValido(dados.cargo)) {
    alert("Cargo inválido: precisa conter letras, não pode ser só números.");
    campos.cargo.focus();
    return;
  }

  if (idEmEdicao === null) {
    const novo = new Funcionario(proximoId++, dados.nome, dados.idade, dados.cargo, dados.salario);
    funcionarios.push(novo);
    console.log("Cadastrado:", novo.toString());
  } else {
    atualizarFuncionario(idEmEdicao, dados);
    console.log("Atualizado:", buscarPorId(idEmEdicao).toString());
    sairDoModoEdicao();
  }

  form.reset();
  atualizarTela();
});

btnCancelar.addEventListener("click", () => sairDoModoEdicao());
campoBusca.addEventListener("input", () => renderizarTabela());

/* =========================================================
   Exercício 4 - Relatórios com filter, map, reduce e Set
   ========================================================= */
const salarioMaiorQue = (lista, limite) => lista.filter(f => f.salario > limite);

const mediaSalarial = lista =>
  lista.length === 0
    ? 0
    : lista.reduce((soma, f) => soma + f.salario, 0) / lista.length;

const cargosUnicos = lista => [...new Set(lista.map(f => f.cargo))];

const nomesMaiusculos = lista => lista.map(f => f.nome.toUpperCase());

function criarSecao(titulo, itens, textoVazio) {
  const secao = document.createElement("div");

  const h3 = document.createElement("h3");
  h3.textContent = titulo;
  secao.appendChild(h3);

  if (itens.length === 0) {
    const p = document.createElement("p");
    p.textContent = textoVazio;
    secao.appendChild(p);
    return secao;
  }

  const ul = document.createElement("ul");
  itens.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
  secao.appendChild(ul);
  return secao;
}

function gerarRelatorios() {
  relatoriosVisiveis = true;
  areaRelatorios.innerHTML = "";

  const ricos = salarioMaiorQue(funcionarios, 5000)
    .map(f => `${f.nome} (${f.cargo}) - ${formatarMoeda(f.salario)}`);

  areaRelatorios.appendChild(
    criarSecao("Funcionários com salário maior que R$ 5.000,00", ricos, "Nenhum funcionário acima de R$ 5.000,00.")
  );

  areaRelatorios.appendChild(
    criarSecao("Média salarial", funcionarios.length ? [formatarMoeda(mediaSalarial(funcionarios))] : [], "Sem funcionários cadastrados.")
  );

  areaRelatorios.appendChild(
    criarSecao("Cargos únicos", cargosUnicos(funcionarios), "Sem funcionários cadastrados.")
  );

  areaRelatorios.appendChild(
    criarSecao("Nomes em maiúsculo", nomesMaiusculos(funcionarios), "Sem funcionários cadastrados.")
  );
}

btnRelatorios.addEventListener("click", () => gerarRelatorios());

/* =========================================================
   Atualização geral da tela
   ========================================================= */
function atualizarTela() {
  renderizarTabela();
  if (relatoriosVisiveis) gerarRelatorios(); // mantém relatórios em dia
}

renderizarTabela();
