using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BackEnd.Data;
using BackEnd.Models;

namespace backAPI.Controllers
{
    [Route("api/[controller]")] // A rota será: api/departamentos
    [ApiController]
    public class DepartamentosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DepartamentosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/departamentos (LISTAR TODOS)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Departamento>>> GetDepartamentos()
        {
            return await _context.Departamentos.ToListAsync();
        }

        // Método para buscar UM departamento específico pelo ID
[HttpGet("{id}")]
public async Task<ActionResult<Departamento>> GetDepartamento(int id)
{
    // Procura no banco de dados o departamento com esse ID
    var departamento = await _context.Departamentos.FindAsync(id);

    if (departamento == null)
    {
        return NotFound(); // Retorna 404 se não achar
    }

    return departamento; // Retorna os dados para o Angular preencher a tela
}

// Método para ATUALIZAR um departamento (PUT)
[HttpPut("{id}")]
public async Task<IActionResult> AtualizarDepartamento(int id, Departamento departamento)
{
    // Por segurança, garantimos que o ID do objeto é o mesmo da URL
    departamento.Id = id;

    // Avisa o banco de dados que esse item foi modificado
    _context.Entry(departamento).State = EntityState.Modified;

    try
    {
        // Tenta salvar as mudanças
        await _context.SaveChangesAsync();
    }
    catch (Exception)
    {
        return BadRequest("Erro ao tentar atualizar o departamento.");
    }

    return NoContent(); // Retorna sucesso (sem conteúdo, pois já atualizou)
}

        // POST: api/departamentos (CADASTRAR)
        [HttpPost]
        public async Task<ActionResult<Departamento>> PostDepartamento(Departamento departamento)
        {
            _context.Departamentos.Add(departamento);
            await _context.SaveChangesAsync();

            // Retorna o status 201 (Created) e o local onde o recurso foi criado
            return CreatedAtAction(nameof(GetDepartamentos), new { id = departamento.Id }, departamento);
            }
            [HttpDelete("{id}")] 
public async Task<IActionResult> DeleteDepartamento(int id)
{
    var departamento = await _context.Departamentos.FindAsync(id);
    if (departamento == null)
    {
        return NotFound(); // Se o ID não existir no banco, ele retorna 404
    }

    _context.Departamentos.Remove(departamento);
    await _context.SaveChangesAsync();

    return NoContent(); // Sucesso!
}


    }
}