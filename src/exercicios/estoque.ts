interface Produto {
  categoria: string;
  quantidade: number;
}

export const agruparEstoque = (produtos: Produto[]): Record<string, number> => {
  return produtos.reduce((acumulado, produto) => {
    if (acumulado[produto.categoria]) {
      acumulado[produto.categoria] += produto.quantidade;
    } else {
      acumulado[produto.categoria] = produto.quantidade;
    }
    return acumulado;
  }, {});
};
