export interface Comentario {
  _id: string;
  publicacionId: string;
  usuarioId: {
    _id: string;
    username: string;
    imagenPerfil?: string;
  };
  mensaje: string;
  modificado: boolean;
  fecha: string;
}