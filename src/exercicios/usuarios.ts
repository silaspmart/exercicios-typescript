interface IUser {
  id: number;
  nome: string;
  email: string;
}

export const extrairUsuarios = (usuarios: IUser[]): string[] => {
  return usuarios.map((usuario) => {
    return usuario.nome;
  });
};
