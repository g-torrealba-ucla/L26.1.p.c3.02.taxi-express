import Cl_mCliente from "./Cl_mCliente.js";

export default class Cl_mTransporte {
  public clientes: Cl_mCliente[] = [];

  agregarCliente(cliente: Cl_mCliente) {
    this.clientes.push(cliente);
  }

  cantidadClientesMayoresDeEdad() {
    let cont = 0;
    for (let i = 0; i < this.clientes.length; i++) {
      if (this.clientes[i].sexo === "F" && this.clientes[i].edad >= 18) {
        cont++;
      }
    }
    return cont;
    /*this.clientes.forEach((cliente) => {
      if (cliente.edad > 18) {
        cont++;
      }
    })
    return cont*/
    //return this.clientes.filter((cliente) => cliente.edad > 18).length;
  }
  menorEdadAtendida() {
    if (this.clientes.length === 0) return 0;
    let menor = Infinity;
    this.clientes.forEach((cliente) => {
      if (cliente.edad < menor) {
        menor = cliente.edad;
      }
    });
    return menor;
  }
  promedioEdadClientes() {
    let acEdades = 0,
      cntClientes = 0;
    for (let i = 0; i < this.clientes.length; i++) {
      acEdades += this.clientes[i].edad;
      cntClientes++;
    }
    if (cntClientes === 0) return 0;
    return acEdades / cntClientes;
    /*let promedio = 0;
    this.clientes.forEach((cliente) => {
      promedio += cliente.edad;
    });
    return promedio / this.clientes.length;*/
  }
}
