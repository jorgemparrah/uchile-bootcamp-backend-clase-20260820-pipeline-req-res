
export class UsuarioNoExisteError extends Error {

  constructor(correo: string) {
    super(`El usuario con correo ${correo} no existe.`);
    this.name = 'UsuarioNoExisteError';
  }

}
