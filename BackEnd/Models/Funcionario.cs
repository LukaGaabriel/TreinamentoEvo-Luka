using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json.Serialization;

namespace BackEnd.Models
{
   public class Funcionario
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Foto { get; set; } = string.Empty;
    public string RG { get; set; } = string.Empty;
    
    // Chave Estrangeira
    public int DepartamentoId { get; set; }
    [JsonIgnore]

    public Departamento? Departamento { get; set; }
}
}