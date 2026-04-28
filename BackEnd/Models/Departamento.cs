using System.Text.Json.Serialization;

namespace BackEnd.Models
{
    public class Departamento
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string Sigla { get; set; } = string.Empty;

        // O [JsonIgnore] evita que o Swagger peça a lista de funcionários no cadastro
        [JsonIgnore]
        public ICollection<Funcionario>? Funcionarios { get; set; }
    }
}