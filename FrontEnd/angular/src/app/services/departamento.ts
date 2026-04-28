import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Departamento } from '../Models/DepartamentoModels';

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService {
  private apiUrl = 'http://localhost:5049/api/departamentos'; // URL da sua API C#

  constructor(private http: HttpClient) { }

  // Listar todos
  getDepartamentos(): Observable<Departamento[]> {
    return this.http.get<Departamento[]>(this.apiUrl);
  }

  // Criar novo
  addDepartamento(depto: Departamento): Observable<Departamento> {
    return this.http.post<Departamento>(this.apiUrl, depto);
  }
deleteDepartamento(id: number): Observable<any> {
    // Ele vai chamar a URL do C# passando o ID, ex: http://localhost:5210/api/departamentos/5
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Busca apenas UM departamento pelo ID (para preencher o formulário)
  getDepartamentoById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Envia os dados alterados para o C# salvar (PUT)
  updateDepartamento(id: number, depto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, depto);
  }


}