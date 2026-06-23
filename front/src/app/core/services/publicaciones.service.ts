import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';



export type OrdenPublicaciones = 'fecha' | 'likes';
 
export interface FiltrosPublicaciones {
  page?: number;
  limit?: number;
  sortBy?: OrdenPublicaciones;
  userId?: string;
}
@Injectable({
  providedIn: 'root',
})
export class PublicacionesService {

  private readonly urlBase = `${environment.apiUrl}/publicaciones`;
  private http = inject(HttpClient)


 listar(filtros: FiltrosPublicaciones = {}): Observable<any> {
    let params = new HttpParams();
    if (filtros.page)   params = params.set('page',   filtros.page.toString());
    if (filtros.limit)  params = params.set('limit',  filtros.limit.toString());
    if (filtros.sortBy) params = params.set('sortBy', filtros.sortBy);
    if (filtros.userId) params = params.set('userId', filtros.userId);
    return this.http.get<any>(this.urlBase, { params });
  }

  crear(dto: any, imagen?: File): Observable<any> {
  const form = new FormData();
  form.append('titulo', dto.titulo);
  form.append('descripcion', dto.descripcion);
  if (imagen) form.append('file', imagen);

  const token = localStorage.getItem('token');

  return this.http.post(this.urlBase, form, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

    eliminar(id: string): Observable<any> {
    return this.http.delete(`${this.urlBase}/${id}`);
  }

    darLike(id: string): Observable<any> {
    return this.http.post(`${this.urlBase}/${id}/like`, {});
  }

    quitarLike(id: string): Observable<any> {
    return this.http.delete(`${this.urlBase}/${id}/like`);
  }





}
