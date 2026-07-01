import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AdminUsersService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/users`;

  listar(): Observable<any> {
    return this.http.get(this.base);
  }

  crear(data: FormData): Observable<any> {
    return this.http.post(this.base, data);
  }

  deshabilitar(id: string): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }

  habilitar(id: string): Observable<any> {
    return this.http.post(`${this.base}/${id}/habilitar`, {});
  }
}