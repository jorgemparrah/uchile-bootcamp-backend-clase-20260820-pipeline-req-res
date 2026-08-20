export class Usuario {

  mail: string;
  name: string;
  pass: string;

  constructor(
    mail: string,
    name: string,
    pass: string
  ) {
    this.mail = mail;
    this.name = name;
    this.pass = pass;
  }

}
