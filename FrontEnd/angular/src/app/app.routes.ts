import { Routes } from '@angular/router';
import { ListaDepartamentosComponent } from './componentes/lista-departamentos/lista-departamentos';
import { FormDepartamentoComponent } from './componentes/form-departamento/form-departamento';
import { ListaFuncionariosComponent } from './componentes/lista-funcionarios/lista-funcionarios'; 
import { FormFuncionarioComponent } from './componentes/form-funcionario/form-funcionario';

export const routes: Routes = [
  { path: '', redirectTo: '/departamentos', pathMatch: 'full' },
  { path: 'departamentos', component: ListaDepartamentosComponent },
  { path: 'departamentos/novo', component: FormDepartamentoComponent },
  { path: 'departamentos/editar/:id', component: FormDepartamentoComponent },
  { path: 'departamentos/:id/funcionarios', component: ListaFuncionariosComponent },
  { path: 'departamentos/:id/funcionarios/novo', component: FormFuncionarioComponent },
  { path: 'departamentos/:id/funcionarios/editar/:funcId', component: FormFuncionarioComponent }
];