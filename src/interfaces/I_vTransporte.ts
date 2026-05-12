import Cl_mCliente from "../models/Cl_mCliente";

// src/interfaces/I_vCurso.ts
export interface I_vTransporte {
  // En lugar de exponer el botón HTML, exponemos una acción
  onNuevoCliente(callback: () => void): void;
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
  }): void;
}
