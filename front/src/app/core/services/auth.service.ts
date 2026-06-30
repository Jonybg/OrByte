import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';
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

getToken(): string | null {
    return localStorage.getItem('token');
  }
getUsuario(): User | null {
    const raw = localStorage.getItem('usuario');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

autorizar(): Observable<any> {
  return this.http.get(`${this.baseUrl}/perfil`);
}

refresh(): Observable<any> {
  return this.http.post(`${this.baseUrl}/refresh`, {});
}


}
