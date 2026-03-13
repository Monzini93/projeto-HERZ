// Gerencia o estado do carrinho de compras utilizando localStorage.
// Responsável por adicionar, remover, atualizar quantidade e expor utilitários
// para outras partes da aplicação.

import { chavesAplicacao } from "../data/mockDados.js";

export function obterCarrinho() {
  try {
    const bruto = window.localStorage.getItem(chavesAplicacao.carrinho);
    return bruto ? JSON.parse(bruto) : [];
  } catch (erro) {
    console.warn("Falha ao ler carrinho do localStorage", erro);
    return [];
  }
}

export function salvarCarrinho(itens) {
  window.localStorage.setItem(chavesAplicacao.carrinho, JSON.stringify(itens));
}

export function adicionarProdutoAoCarrinho(produto) {
  const carrinhoAtual = obterCarrinho();
  const existente = carrinhoAtual.find((item) => item.id === produto.id);

  if (existente) {
    existente.quantidade += 1;
  } else {
    carrinhoAtual.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1,
    });
  }

  salvarCarrinho(carrinhoAtual);
}

export function removerProdutoDoCarrinho(idProduto) {
  const carrinhoFiltrado = obterCarrinho().filter((item) => item.id !== idProduto);
  salvarCarrinho(carrinhoFiltrado);
}

export function atualizarQuantidadeProduto(idProduto, novaQuantidade) {
  const carrinhoAtual = obterCarrinho();

  const item = carrinhoAtual.find((produto) => produto.id === idProduto);
  if (!item) return;

  if (novaQuantidade <= 0) {
    salvarCarrinho(carrinhoAtual.filter((produto) => produto.id !== idProduto));
  } else {
    item.quantidade = novaQuantidade;
    salvarCarrinho(carrinhoAtual);
  }
}

export function calcularTotalCarrinho() {
  return obterCarrinho().reduce((total, item) => total + item.preco * item.quantidade, 0);
}

export function atualizarBadgeCarrinho() {
  const elementoBadge = document.getElementById("cartCount");
  if (!elementoBadge) return;

  const carrinho = obterCarrinho();
  const quantidadeTotal = carrinho.reduce((total, item) => total + item.quantidade, 0);

  elementoBadge.textContent = String(quantidadeTotal);
}

