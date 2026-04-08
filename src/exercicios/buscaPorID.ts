export const buscarPorId = <T extends { id: number }>(
  lista: T[],
  id: number
): T | undefined => {
  return lista.find((item) => item.id === id);
};
