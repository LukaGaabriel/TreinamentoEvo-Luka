import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router'; // <-- ActivatedRoute adicionado
import { FormsModule } from '@angular/forms';
import { DepartamentoService } from '../../services/departamento'; // Verifique se precisa do .service aqui
// import { Departamento } from '../../models/departamento.model'; // Pode deixar comentado se estiver usando any

@Component({
  selector: 'app-form-departamento',
  standalone: true,
  imports: [FormsModule, RouterLink], 
  templateUrl: './form-departamento.html',
  styleUrl: './form-departamento.css'
})
export class FormDepartamentoComponent implements OnInit {
  
  departamento: any = {
    nome: '',
    sigla: ''
  };

  // Variável para guardar o ID se estivermos no modo de edição
  idEdicao: number | null = null; 

  constructor(
    private deptoService: DepartamentoService,
    private router: Router,
    private route: ActivatedRoute // <-- Injetamos o leitor de rotas aqui
  ) {}

  ngOnInit(): void {
    // 1. Assim que a tela abre, ele olha a URL para ver se tem um ID
    const idDaUrl = this.route.snapshot.paramMap.get('id');
    
    if (idDaUrl) {
      // 2. Se achou um ID, entra no MODO EDIÇÃO
      this.idEdicao = Number(idDaUrl);
      
      // 3. Busca os dados lá do C# para preencher as caixinhas da tela
      this.deptoService.getDepartamentoById(this.idEdicao).subscribe({
        next: (dados) => {
          this.departamento = dados; // As caixinhas do HTML vão se preencher sozinhas aqui!
        },
        error: (erro) => console.error('Erro ao buscar o departamento para edição', erro)
      });
    }
  }

  salvar(): void {
    if (this.idEdicao) {
      // --- MODO EDIÇÃO (PUT) ---
      // Se tem ID de edição, ele chama o método updateDepartamento
      this.deptoService.updateDepartamento(this.idEdicao, this.departamento).subscribe({
        next: () => {
          alert('Departamento atualizado com sucesso!');
          this.router.navigate(['/departamentos']); 
        },
        error: (erro) => {
          console.error('Erro ao atualizar', erro);
          alert('Erro ao atualizar. Olhe o console (F12).');
        }
      });

    } else {
      // --- MODO CADASTRO (POST) ---
      // Se NÃO tem ID, ele chama o método addDepartamento como era antes
      this.deptoService.addDepartamento(this.departamento).subscribe({
        next: () => {
          alert('Departamento salvo com sucesso!');
          this.router.navigate(['/departamentos']); 
        },
        error: (erro) => {
          console.error('Erro ao salvar', erro);
          alert('Erro ao salvar. Olhe o console (F12).');
        }
      });
    }
  }
}