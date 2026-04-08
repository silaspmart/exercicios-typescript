export enum Status {
  Pendente,
  Enviado,
  Entregue,
}

export const msgStatus = (status: Status): string => {
  try {
    if (status === Status.Pendente) {
      return "Seu pedido está sendo preparado.";
    }

    if (status === Status.Enviado) {
      return "Seu pedido já saiu para entrega!";
    }

    if (status === Status.Entregue) {
      return "Seu pedido foi entregue.";
    }

    throw new Error("Status inválido");
  } catch (error) {
    return "Status desconhecido.";
  }
};
