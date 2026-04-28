using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BackEnd.Data;
using BackEnd.Models;

namespace backAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FuncionariosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FuncionariosController(AppDbContext context)
        {
            _context = context;
        }


        [HttpGet("departamento/{departamentoId}")]
        public async Task<ActionResult<IEnumerable<Funcionario>>> GetFuncionariosPorDepartamento(int departamentoId)
        {
            // Vai no banco e filtra: "Me dê todos onde a coluna DepartamentoId seja igual ao número que veio na URL"
            var funcionarios = await _context.Funcionarios
                                             .Where(f => f.DepartamentoId == departamentoId)
                                             .ToListAsync();

            // Se não tiver ninguém, devolvemos uma lista vazia (assim o Angular mostra aquela mensagem bonita de "Nenhum funcionário")
            if (funcionarios == null || !funcionarios.Any())
            {
                return Ok(new List<Funcionario>());
            }

            return Ok(funcionarios); // Devolve a lista preenchida!
        }
        // GET: api/funcionarios (Listar todos com o nome do Departamento)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Funcionario>>> GetFuncionarios()
        {
            // O .Include traz os dados do Departamento junto (como um JOIN no SQL)
            return await _context.Funcionarios.Include(f => f.Departamento).ToListAsync();
        }

        

        // POST: api/funcionarios (CADASTRAR)
        [HttpPost]
        public async Task<ActionResult<Funcionario>> PostFuncionario(Funcionario funcionario)
        {
            _context.Funcionarios.Add(funcionario);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetFuncionarios), new { id = funcionario.Id }, funcionario);
        }

        // Método para DELETAR um funcionário (DELETE)
[HttpDelete("{id}")]
public async Task<IActionResult> DeleteFuncionario(int id)
{
    // 1. Procura o funcionário no banco de dados
    var funcionario = await _context.Funcionarios.FindAsync(id);
    
    // 2. Se não achar, devolve 404
    if (funcionario == null)
    {
        return NotFound();
    }

    // 3. Se achar, remove e salva
    _context.Funcionarios.Remove(funcionario);
    await _context.SaveChangesAsync();

    return NoContent(); // Sucesso!
}
        // 1. Busca UM funcionário para preencher a tela
[HttpGet("{id}")]
public async Task<ActionResult<Funcionario>> GetFuncionario(int id)
{
    var funcionario = await _context.Funcionarios.FindAsync(id);
    if (funcionario == null) return NotFound();
    return funcionario;
}

// 2. Salva as alterações (PUT)
[HttpPut("{id}")]
public async Task<IActionResult> AtualizarFuncionario(int id, Funcionario funcionario)
{
    funcionario.Id = id; // Garante que o ID não vai mudar
    _context.Entry(funcionario).State = EntityState.Modified;

    try { await _context.SaveChangesAsync(); }
    catch (Exception) { return BadRequest(); }

    return NoContent();
}

    }
}