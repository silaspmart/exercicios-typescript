import { calculoDesconto } from "./exercicios/calculo-descontos";
import { extrairUsuarios } from "./exercicios/usuarios";
import { agruparEstoque } from "./exercicios/estoque";
import { buscarPorId } from "./exercicios/busca-ID";
import { msgStatus, Status } from "./exercicios/status-pedido";

console.clear();

console.log("Executando exercícios: \n");

console.log("Exercício 1) Calcular desconto:");
console.log(calculoDesconto(1000, "ELETRONICOS"));
console.log(calculoDesconto(2000, "ELETRONICOS"));
console.log(calculoDesconto(3000, "ELETRONICOS"));
console.log(calculoDesconto(1000, "VESTUARIO"));
console.log(calculoDesconto(2000, "VESTUARIO"));
console.log(calculoDesconto(3000, "VESTUARIO"));

const listaUsuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "João", email: "joao@email.com" },
  { id: 3, nome: "Maria", email: "maria@email.com" },
  { id: 4, nome: "Carlos", email: "carlos@email.com" },
  { id: 5, nome: "Fernanda", email: "fernanda@email.com" },
];

console.log("Exercício 2) Nomes:", extrairUsuarios(listaUsuarios));

const listaProdutos = [
  { categoria: "ELETRONICOS", quantidade: 10 },
  { categoria: "ELETRONICOS", quantidade: 5 },
  { categoria: "VESTUARIO", quantidade: 8 },
  { categoria: "VESTUARIO", quantidade: 2 },
  { categoria: "ALIMENTOS", quantidade: 20 },
  { categoria: "ALIMENTOS", quantidade: 10 },
];

console.log("Exercício 3) Estoque agrupado:", agruparEstoque(listaProdutos));

const usuarios = [
  { id: 1, nome: "Ana", email: "ana@email.com" },
  { id: 2, nome: "João", email: "joao@email.com" },
];

const produtos = [
  { id: 1, nome: "Notebook", preco: 3000 },
  { id: 2, nome: "Celular", preco: 1500 },
];

console.log("Buscar usuário:", buscarPorId(usuarios, 2));
console.log("Buscar produto:", buscarPorId(produtos, 1));

console.log(msgStatus(Status.Pendente));
