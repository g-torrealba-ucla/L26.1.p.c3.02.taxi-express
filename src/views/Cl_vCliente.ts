import { I_vCliente } from "../interfaces/I_vCliente";

export default class Cl_cClientePlain implements I_vCliente {
  inNombre: HTMLInputElement;
  inEdad: HTMLInputElement;
  inSexo: HTMLSelectElement;
  inServicio: HTMLSelectElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  constructor() {
    this.vista = document.getElementById("cliente") as HTMLElement;
    this.inNombre = document.getElementById(
      "cliente_inNombre",
    ) as HTMLInputElement;
    this.inEdad = document.getElementById("cliente_inEdad") as HTMLInputElement;
    this.inSexo = document.getElementById(
      "cliente_inSexo",
    ) as HTMLSelectElement;
    this.inServicio = document.getElementById(
      "cliente_inServicio",
    ) as HTMLSelectElement;
    this.btCancelar = document.getElementById(
      "cliente_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "cliente_btAceptar",
    ) as HTMLButtonElement;
  }
  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get edad(): number {
    return parseInt(this.inEdad.value.trim());
  }
  get sexo(): "M" | "F" {
    return this.inSexo.value.trim() === "1" ? "M" : "F";
  }
  get servicio(): 1 | 2 {
    return parseInt(this.inServicio.value.trim()) === 1 ? 1 : 2;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
