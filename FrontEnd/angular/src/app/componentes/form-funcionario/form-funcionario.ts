import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { FuncionarioService } from '../../services/funcionario'; 

@Component({
  selector: 'app-form-funcionario',
  standalone: true,
  imports: [FormsModule, RouterLink], 
  templateUrl: './form-funcionario.html',
  styleUrl: './form-funcionario.css'
})
export class FormFuncionarioComponent implements OnInit {

  funcionario: any = { nome: '', rg: '', departamentoId: 0 };
  idEdicao: number | null = null; 

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private funcService: FuncionarioService
  ) {}

  ngOnInit(): void {
    // 1. Pega o ID do departamento (para saber para onde voltar)
    const idDepto = this.route.snapshot.paramMap.get('id');
    if (idDepto) {
      this.funcionario.departamentoId = Number(idDepto);
    }

    // 2. Pega o ID do funcionário (se existir, estamos no MODO EDIÇÃO)
    const idFunc = this.route.snapshot.paramMap.get('funcId');
    if (idFunc) {
      this.idEdicao = Number(idFunc);
      this.funcService.getFuncionarioById(this.idEdicao).subscribe({
        next: (dados) => this.funcionario = dados,
        error: (erro) => console.error('Erro ao buscar funcionário', erro)
      });
    }
  }

  salvar(): void {
    if (!this.funcionario.nome || !this.funcionario.rg) {
      alert('Preencha o Nome e o RG!'); return;
    }

    if (this.idEdicao) {
      // MODO EDIÇÃO (PUT)
      this.funcService.updateFuncionario(this.idEdicao, this.funcionario).subscribe({
        next: () => {
          alert('Funcionário atualizado!');
          this.router.navigate(['/departamentos', this.funcionario.departamentoId, 'funcionarios']);
        },
        error: (erro) => alert('Erro ao atualizar.')
      });
    } else {
      // MODO CADASTRO (POST)
      this.funcService.addFuncionario(this.funcionario).subscribe({
        next: () => {
          alert('Funcionário cadastrado!');
          this.router.navigate(['/departamentos', this.funcionario.departamentoId, 'funcionarios']);
        },
        error: (erro) => alert('Erro ao salvar.')
      });
    }
  }
}