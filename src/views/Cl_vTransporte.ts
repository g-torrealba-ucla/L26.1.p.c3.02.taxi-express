import { I_vTransporte } from "../interfaces/I_vTransporte";
import Cl_mCliente from "../models/Cl_mCliente";

const html = String.raw;

export default class Cl_cTransporte implements I_vTransporte {
  lblCntFemMayores: HTMLLabelElement;
  lblMenorEdad: HTMLLabelElement;
  lblPromedioEdad: HTMLLabelElement;
  btNuevoCliente: HTMLButtonElement;
  tbClientes: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoCliente = document.getElementById(
      "body_btNuevoCliente",
    ) as HTMLButtonElement;
    this.lblCntFemMayores = document.getElementById(
      "body_lblCntFemMayores",
    ) as HTMLLabelElement;
    this.lblMenorEdad = document.getElementById(
      "body_lblMenorEdad",
    ) as HTMLLabelElement;
    this.lblPromedioEdad = document.getElementById(
      "body_lblPromedioEdad",
    ) as HTMLLabelElement;
    this.tbClientes = document.getElementById(
      "body_clientes",
    ) as HTMLTableElement;
  }
  onNuevoCliente(callback: () => void): void {
    this.btNuevoCliente.onclick = callback;
  }
  mostrarClientes({
    clientes,
    cntFemMayores,
    menorEdad,
    promedioEdad,
  }: {
    clientes: Cl_mCliente[];
    cntFemMayores: number;
    menorEdad: number;
    promedioEdad: number;
  }): void {
    this.tbClientes.innerHTML = "";
    clientes.forEach((cliente) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td>${cliente.nombre}</td>
        <td>${cliente.edad}</td>
        <td>${cliente.sexo}</td>
        <td>${cliente.servicio}</td>
      `;
      this.tbClientes.appendChild(tr);
    });
    this.lblCntFemMayores.innerHTML = cntFemMayores.toString();
    this.lblMenorEdad.innerHTML = menorEdad.toString();
    this.lblPromedioEdad.innerHTML = promedioEdad.toString();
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
