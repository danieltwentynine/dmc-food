export const formataPreco = (preco: number) =>
  preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
