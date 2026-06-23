export interface Publicacion {
  _id: string;
  titulo: string;
  descripcion: string;
  imagenUrl?: string;
  autor: string;
  likes: string[];
  cantidadLikes: number;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
}