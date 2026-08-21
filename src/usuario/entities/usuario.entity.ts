export class Usuario {

  mail: string;
  name: string;
  pass: string;
  age: number;
  active: boolean;

  constructor(
    mail: string,
    name: string,
    pass: string,
    age: number,
    active: boolean = true
  ) {
    this.mail = mail;
    this.name = name;
    this.pass = pass;
    this.age = age;
    this.active = active;
  }

}
