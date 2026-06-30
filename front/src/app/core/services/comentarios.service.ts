import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Comentario } from '../models/Comentario'; 
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ComentariosService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;
  comentarioAgregado = signal<string | null>(null); 

  listar(publicacionId: string, page = 1, limit = 10): Observable<any> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get(`${this.base}/publicaciones/${publicacionId}/comentarios`, { params });
  }

crear(publicacionId: string, mensaje: string): Observable<Comentario> {
  return this.http.post<Comentario>(
    `${this.base}/publicaciones/${publicacionId}/comentarios`,
    { mensaje }
  ).pipe(
    tap(() => this.comentarioAgregado.set(publicacionId))
  );
}

  editar(publicacionId: string, comentarioId: string, mensaje: string): Observable<Comentario> {
    return this.http.put<Comentario>(
      `${this.base}/publicaciones/${publicacionId}/comentarios/${comentarioId}`,
      { mensaje }
    );
  }
}