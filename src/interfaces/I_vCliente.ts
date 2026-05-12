export interface I_vCliente {
  get nombre(): string;
  get edad(): number;
  get sexo(): "M" | "F";
  get servicio(): 1 | 2;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
