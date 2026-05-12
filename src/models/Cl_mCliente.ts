export default class Cl_mCliente {
  private _nombre: string = "";
  private _edad: number = 0;
  private _sexo: "M" | "F" = "M";
  private _servicio: 1 | 2 = 1;

  constructor({
    nombre,
    edad,
    sexo,
    servicio,
  }: {
    nombre: string;
    edad: number;
    sexo: "M" | "F";
    servicio: 1 | 2;
  }) {
    this.nombre = nombre;
    this.edad = edad;
    this.sexo = sexo;
    this.servicio = servicio;
  }
  set nombre(value: string) {
    this._nombre = value;
  }
  get nombre(): string {
    return this._nombre;
  }
  set edad(value: number) {
    this._edad = +value;
  }
  get edad(): number {
    return this._edad;
  }
  set sexo(value: "M" | "F") {
    this._sexo = value;
  }
  get sexo(): "M" | "F" {
    return this._sexo;
  }
  set servicio(value: 1 | 2) {
    this._servicio = value;
  }
  get servicio(): 1 | 2 {
    return this._servicio;
  }
}
