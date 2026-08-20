
export class FormatoCorreoIncorrectoError extends Error {

  constructor(correo: string) {
    super(`El correo ${correo} no tiene un formato válido.`);
    this.name = 'FormatoCorreoIncorrectoError';
  }

}
