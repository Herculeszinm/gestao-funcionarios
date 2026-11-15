/* ==========================================================
   Gestão de Funcionários – JavaScript puro
   ========================================================== */

/* ---------- Exercício 1: classe Funcionario ---------- */
class Funcionario {
  constructor(id, nome, idade, cargo, salario) {
    this._id = id;
    this.nome = nome;       // usa os setters abaixo
    this.idade = idade;
    this.cargo = cargo;
    this.salario = salario;
  }

  // get / set
  get id() { return this._id; }

  get nome() { return this._nome; }
  set nome(valor) { this._nome = String(valor).trim(); }

  get idade() { return this._idade; }
  set idade(valor) { this._idade = Number(valor); }

  get cargo() { return this._cargo; }
  set cargo(valor) { this._cargo = String(valor).trim(); }

  get salario() { return this._salario; }
  set salario(valor) { this._salario = Number(valor); }

  toString() {
    return `${this.nome} - ${this.idade} anos - ${this.cargo} - ${formatarMoeda(this.salario)}`;
  }
}

/* ---------- Estado (armazenado em memória) ---------- */
const funcionarios = [];
let proximoId = 1;
let idEmEdicao = null;

/* ---------- Referências do DOM ---------- */
const form = document.getElementById('formFuncionario');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const inputCargo = document.getElementById('cargo');
const inputSalario = document.getElementById('salario');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const tituloFormulario = document.getElementById('tituloFormulario');
const tabela = document.getElementById('tabelaFuncionarios');
const caixaMensagem = document.getElementById('mensagem');
const tituloRelatorio = document.getElementById('tituloRelatorio');
const resultadoRelatorio = document.getElementById('resultadoRelatorio');

/* ---------- Exercício 3: funções lambda (arrow functions) ----------
   Antes (função tradicional):
     function buscarPorId(id) {
       return funcionarios.find(function (f) { return f.id === id; });
     }
   Depois (arrow function):
     const buscarPorId = (id) => funcionarios.find(f => f.id === id);
*/
const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const buscarPorId = (id) => funcionarios.find(f => f.id === id);

const buscarPorNome = (nome) =>
  funcionarios.filter(f => f.nome.toLowerCase().includes(nome.toLowerCase()));

const removerPorId = (id) => {
  const indice = funcionarios.findIndex(f => f.id === id);
  if (indice !== -1) funcionarios.splice(indice, 1);
};

const atualizarFuncionario = (id, nome, idade, cargo, salario) => {
  const f = buscarPorId(id);
  f.nome = nome;
  f.idade = idade;
  f.cargo = cargo;
  f.salario = salario;
};

/* ---------- Mensagens ---------- */
/* ---------- Validação do nome: só letras, espaços, apóstrofo e hífen ---------- */
const nomeValido = (texto) => /^\p{L}[\p{L}\s'-]*$/u.test(texto.trim());

const validarNome = () => {
  // Marca o campo como inválido para o Bootstrap mostrar a mensagem em vermelho
  inputNome.setCustomValidity(nomeValido(inputNome.value) ? '' : 'Nome inválido');
};
inputNome.addEventListener('input', validarNome);

/* ---------- Validação do cargo: precisa começar com letra e não pode ter números ---------- */
const cargoValido = (texto) => /^\p{L}[\p{L}\s'./&+-]*$/u.test(texto.trim());

const validarCargo = () => {
  inputCargo.setCustomValidity(cargoValido(inputCargo.value) ? '' : 'Cargo inválido');
};
inputCargo.addEventListener('input', validarCargo);

let temporizadorMensagem;
const mostrarMensagem = (texto, tipo = 'success') => {
  console.log(texto);
  caixaMensagem.textContent = texto;
  caixaMensagem.className = `alert alert-${tipo}`;
  clearTimeout(temporizadorMensagem);
  temporizadorMensagem = setTimeout(() => caixaMensagem.classList.add('d-none'), 3000);
};

/* ---------- Renderização da tabela (Exercício 1) ---------- */
const criarCelula = (texto) => {
  const td = document.createElement('td');
  td.textContent = texto; // textContent evita injeção de HTML
  return td;
};

const renderizarTabela = () => {
  tabela.innerHTML = '';

  if (funcionarios.length === 0) {
    const tr = document.createElement('tr');
    const td = criarCelula('Nenhum funcionário cadastrado.');
    td.colSpan = 5;
    td.className = 'text-center text-muted py-4';
    tr.appendChild(td);
    tabela.appendChild(tr);
    return;
  }

  funcionarios.forEach(f => {
    const tr = document.createElement('tr');
    if (f.id === idEmEdicao) tr.classList.add('em-edicao');

    tr.appendChild(criarCelula(f.nome));
    tr.appendChild(criarCelula(f.idade));
    tr.appendChild(criarCelula(f.cargo));
    tr.appendChild(criarCelula(formatarMoeda(f.salario)));

    const tdAcoes = document.createElement('td');
    tdAcoes.className = 'acoes';

    // Exercício 2: onclick com função anônima tradicional
    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'btn btn-sm btn-warning me-1';
    btnEditar.textContent = 'Editar';
    btnEditar.onclick = function () {
      carregarParaEdicao(f.id);
    };

    // Exercício 3: o mesmo evento reescrito com arrow function
    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.className = 'btn btn-sm btn-danger';
    btnExcluir.textContent = 'Excluir';
    btnExcluir.onclick = () => excluirFuncionario(f.id);

    tdAcoes.appendChild(btnEditar);
    tdAcoes.appendChild(btnExcluir);
    tr.appendChild(tdAcoes);
    tabela.appendChild(tr);
  });
};

/* ---------- Formulário ---------- */
const limparFormulario = () => {
  form.reset();
  form.classList.remove('was-validated');
  idEmEdicao = null;
  tituloFormulario.textContent = 'Novo funcionário';
  btnCadastrar.textContent = 'Cadastrar';
  btnCancelar.classList.add('d-none');
};

const carregarParaEdicao = (id) => {
  const f = buscarPorId(id);
  if (!f) return;
  idEmEdicao = id;
  inputNome.value = f.nome;
  inputIdade.value = f.idade;
  inputCargo.value = f.cargo;
  inputSalario.value = f.salario;
  tituloFormulario.textContent = 'Editando funcionário';
  btnCadastrar.textContent = 'Salvar alterações';
  btnCancelar.classList.remove('d-none');
  form.classList.remove('was-validated');
  renderizarTabela();
  inputNome.focus();
};

const excluirFuncionario = (id) => {
  const f = buscarPorId(id);
  if (!f || !confirm(`Excluir ${f.nome}?`)) return;
  removerPorId(id);
  if (id === idEmEdicao) limparFormulario();
  renderizarTabela();
  atualizarRelatorio();
  mostrarMensagem('Funcionário excluído.', 'warning');
};

/* ---------- Eventos: cadastrar / salvar edição / cancelar ---------- */
// Função anônima tradicional no evento de clique
btnCadastrar.addEventListener('click', function () {
  validarNome();
  validarCargo();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  if (idEmEdicao === null) {
    funcionarios.push(new Funcionario(
      proximoId++,
      inputNome.value,
      inputIdade.value,
      inputCargo.value,
      inputSalario.value
    ));
    mostrarMensagem('Funcionário cadastrado com sucesso.');
  } else {
    atualizarFuncionario(
      idEmEdicao,
      inputNome.value,
      inputIdade.value,
      inputCargo.value,
      inputSalario.value
    );
    mostrarMensagem('Funcionário atualizado com sucesso.');
  }

  limparFormulario();
  renderizarTabela();
  atualizarRelatorio();
});

// Arrow function no evento de clique
btnCancelar.addEventListener('click', () => {
  limparFormulario();
  renderizarTabela();
});

/* ---------- Exercício 4: relatórios (filter, map, reduce, Set) ---------- */
let relatorioAtual = null; // guarda qual relatório está na tela

const mostrarRelatorio = (titulo, linhas) => {
  tituloRelatorio.textContent = titulo;
  resultadoRelatorio.innerHTML = '';

  if (linhas.length === 0) linhas = ['Nenhum resultado para este relatório.'];

  linhas.forEach(texto => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = texto;
    resultadoRelatorio.appendChild(li);
  });
};

// Cada relatório é calculado na hora, a partir do array atual de funcionários
const relatorios = {
  // filter + map
  acima5000: () => ({
    titulo: 'Funcionários com salário acima de R$ 5.000',
    linhas: funcionarios.filter(f => f.salario > 5000).map(f => f.toString())
  }),

  // reduce
  media: () => ({
    titulo: 'Média salarial',
    linhas: funcionarios.length === 0
      ? []
      : [formatarMoeda(funcionarios.reduce((soma, f) => soma + f.salario, 0) / funcionarios.length)]
  }),

  // map + Set
  cargos: () => ({
    titulo: 'Cargos únicos',
    linhas: [...new Set(funcionarios.map(f => f.cargo))]
  }),

  // map
  maiusculo: () => ({
    titulo: 'Nomes em maiúsculo',
    linhas: funcionarios.map(f => f.nome.toUpperCase())
  })
};

// Recalcula o relatório que está aberto (chamada após cadastrar, editar ou excluir)
const atualizarRelatorio = () => {
  if (relatorioAtual === null) return;
  const { titulo, linhas } = relatorios[relatorioAtual]();
  mostrarRelatorio(titulo, linhas);
};

const botoesRelatorio = {
  btnAcima5000: 'acima5000',
  btnMedia: 'media',
  btnCargos: 'cargos',
  btnMaiusculo: 'maiusculo'
};

Object.keys(botoesRelatorio).forEach(idBotao => {
  document.getElementById(idBotao).addEventListener('click', () => {
    relatorioAtual = botoesRelatorio[idBotao];
    atualizarRelatorio();
  });
});

/* ---------- Início ---------- */
renderizarTabela();
