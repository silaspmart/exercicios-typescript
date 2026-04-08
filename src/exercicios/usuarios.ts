interface User {
  id: number;
  nome: string;
  email: string;
}

export const extrairNomes = (usuarios: User[]): string[] => {
  return usuarios.map((usuario) => {
    return usuario.nome;
  });
};
