export interface User {
  _id: string;    
  nombre: string;       
  apellido: string;
  username: string;
  correo: string;
  perfil: 'usuario' | 'administrador'; 
  descripcion?: string;   
  imagenPerfil?: string;
  activo: boolean;
}