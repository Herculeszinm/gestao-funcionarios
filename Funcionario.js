class Funcionario {
  constructor(id, nome, idade, cargo, salario) {
    this._id = id;
    this.nome = nome;
    this.idade = idade;
    this.cargo = cargo;
    this.salario = salario;
  }

  // Getters e setters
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
    const salarioFormatado = this.salario.toLocaleString(
      'pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }
    );

    return `${this.nome} - ${this.idade} anos - ${this.cargo} - ${salarioFormatado}`;
  }
}