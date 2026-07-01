import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EstadisticasService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/estadisticas`;

  publicacionesPorUsuario(desde: string, hasta: string): Observable<any> {
    return this.http.get(
      `${this.base}/publicaciones-por-usuario?desde=${desde}&hasta=${hasta}`
    );
  }

  comentariosPorLapso(desde: string, hasta: string): Observable<any> {
    return this.http.get(
      `${this.base}/comentarios-por-lapso?desde=${desde}&hasta=${hasta}`
    );
  }

  comentariosPorPublicacion(desde: string, hasta: string): Observable<any> {
    return this.http.get(
      `${this.base}/comentarios-por-publicacion?desde=${desde}&hasta=${hasta}`
    );
  }
}