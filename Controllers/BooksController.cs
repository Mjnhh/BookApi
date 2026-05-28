using BookApi.Data;
using BookApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly AppDbContext _ctx;

        public BooksController(AppDbContext ctx)
        {
            _ctx = ctx;
        }

        // GET: api/books
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Book>>> GetAll()
        {
            return Ok(await _ctx.Books.ToListAsync());
        }

        // GET: api/books/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Book>> GetById(int id)
        {
            var book = await _ctx.Books.FindAsync(id);
            if (book == null) return NotFound(new { message = $"Không tìm thấy sách có id = {id}" });
            return Ok(book);
        }

        // POST: api/books
        [HttpPost]
        public async Task<ActionResult<Book>> Create(Book book)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            _ctx.Books.Add(book);
            await _ctx.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = book.Id }, book);
        }

        // PUT: api/books/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Book book)
        {
            if (id != book.Id) return BadRequest(new { message = "Id trong URL khác Id trong body" });
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var db = await _ctx.Books.FindAsync(id);
            if (db == null) return NotFound(new { message = $"Không tìm thấy sách có id = {id}" });

            db.Title = book.Title;
            db.Author = book.Author;
            db.Price = book.Price;
            await _ctx.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/books/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var book = await _ctx.Books.FindAsync(id);
            if (book == null) return NotFound(new { message = $"Không tìm thấy sách có id = {id}" });

            _ctx.Books.Remove(book);
            await _ctx.SaveChangesAsync();
            return NoContent();
        }
    }
}
