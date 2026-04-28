import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FuncionarioService } from '../../services/funcionario';
@Component({
  selector: 'app-lista-funcionarios',
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './lista-funcionarios.html', // (ajuste se tiver .component.html)
  styleUrl: './lista-funcionarios.css'
})
export class ListaFuncionariosComponent implements OnInit {

  funcionarios: any[] = [];
  departamentoId!: number;

  constructor(
    private route: ActivatedRoute,
    private funcService: FuncionarioService,
    private cdr: ChangeDetectorRef // <-- 2. Injetado aqui
  ) {}

  ngOnInit(): void {
    // 1. Pega o ID que está na URL (ex: /departamentos/2/funcionarios -> pega o 2)
    const idDaUrl = this.route.snapshot.paramMap.get('id');

    if (idDaUrl) {
      this.departamentoId = Number(idDaUrl);
      this.carregarFuncionarios();
    }
  }

  carregarFuncionarios(): void {
    // 2. Chama o serviço passando o ID do departamento
    this.funcService.getFuncionariosPorDepartamento(this.departamentoId).subscribe({
      next: (dados) => {
        this.funcionarios = dados;
        console.log('Funcionários recebidos:', dados);
        this.cdr.detectChanges();
      },
      error: (erro) => console.error('Erro ao buscar funcionários', erro)
    });
  }

  deletar(id: number): void {
    if (confirm('Tem certeza que deseja demitir/excluir este funcionário?')) {
      this.funcService.deleteFuncionario(id).subscribe({
        next: () => {
          alert('Funcionário excluído com sucesso!');
          this.carregarFuncionarios(); // Atualiza a tabela na mesma hora!
        },
        error: (erro) => {
          console.error('Erro ao excluir', erro);
          alert('Erro ao excluir. F12 no console para ver o motivo.');
        }
      });
    }
  }
}