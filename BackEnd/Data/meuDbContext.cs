using Microsoft.EntityFrameworkCore;
using BackEnd.Models; // Para enxergar as classes Departamento e Funcionario

namespace BackEnd.Data // Verifique se o namespace bate com o do seu projeto
{
    public class AppDbContext : DbContext 
    {
        // Esse construtor é importante para o Entity Framework funcionar
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) 
        {
        }

        // Mapeamento das suas tabelas
        public DbSet<Departamento> Departamentos { get; set; }
        public DbSet<Funcionario> Funcionarios { get; set; }
    }
}