import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AuthService {


  
private readonly baseUrl = `${environment.apiUrl}/auth`;

private readonly http = inject(HttpClient)


registrar(data: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

login(credenciales: { identifier: string; contrasena: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credenciales);
  }

  logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('username');
}

}
