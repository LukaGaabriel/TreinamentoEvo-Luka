import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <-- 1. Importado aqui
import { RouterLink } from '@angular/router';
import { DepartamentoService } from '../../services/departamento'; 

@Component({
  selector: 'app-lista-departamentos',
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './lista-departamentos.html',
  styleUrl: './lista-departamentos.css'
})
export class ListaDepartamentosComponent implements OnInit {
  
  departamentos: any[] = [];

  constructor(
    private deptoService: DepartamentoService,
    private cdr: ChangeDetectorRef // <-- 2. Injetado aqui
  ) {}

  ngOnInit(): void {
    this.carregarDepartamentos();
  }

  carregarDepartamentos(): void {
    this.deptoService.getDepartamentos().subscribe({
      next: (dados: any) => {
        this.departamentos = dados;
        console.log('Dados recebidos da API:', this.departamentos);
        
        // 3. O CUTUCÃO: Força o HTML a se atualizar na mesma hora!
        this.cdr.detectChanges(); 
      },
      error: (erro) => console.error('Erro:', erro)
    });
  }

  deletar(id: number | undefined): void {
    if (!id) return; 
    
    if (confirm('Tem certeza que deseja excluir este departamento?')) {
      this.deptoService.deleteDepartamento(id).subscribe({
        next: () => {
          alert('Departamento excluído!');
          this.carregarDepartamentos(); 
        },
        error: (erro) => alert('Erro ao excluir.')
      });
    }
  }
}