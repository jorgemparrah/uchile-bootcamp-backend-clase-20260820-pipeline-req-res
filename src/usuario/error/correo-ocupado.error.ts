
export class CorreoOcupadoError extends Error {

  constructor(correo: string) {
    super(`El usuario con correo ${correo} ya existe.`);
    this.name = 'CorreoOcupadoError';
  }

}
