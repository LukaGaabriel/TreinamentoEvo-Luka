import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FuncionarioService {
  // Lembre-se de confirmar se a porta do seu C# é essa mesma
  private apiUrl = 'http://localhost:5049/api/funcionarios'; 

  constructor(private http: HttpClient) { }

  // Essa é a grande jogada: buscar apenas funcionários de um departamento específico!
  getFuncionariosPorDepartamento(departamentoId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/departamento/${departamentoId}`);
  }

  // Envia os dados do novo funcionário para o C# (POST)
  addFuncionario(funcionario: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, funcionario);
  }

  // DELETE: Exclui um funcionário pelo ID
  deleteFuncionario(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  // Busca apenas UM funcionário (para preencher o formulário)
  getFuncionarioById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Envia os dados atualizados para o C# salvar (PUT)
  updateFuncionario(id: number, funcionario: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, funcionario);
  }

}