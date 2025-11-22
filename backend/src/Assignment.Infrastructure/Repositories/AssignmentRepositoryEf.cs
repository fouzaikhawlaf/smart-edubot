namespace AsseigmentApi.src.Assignment.Infrastructure.Repositories
{
    using AsseigmentApi.src.Assignment.Application.Interfaces;
    using Assignment.Application.Interfaces;
    using Assignment.Domain.Entities;
    using global::AssignmentsService.Infrastructure.Data;
    using Microsoft.EntityFrameworkCore;

    namespace AssignmentsService.Infrastructure.Repositories
    {
        public class AssignmentRepositoryEf : IAssignmentRepository
        {
            private readonly AppDbContext _db;

            public AssignmentRepositoryEf(AppDbContext db)
            {
                _db = db;
            }

            // -------------------------------------------------------
            // GET LIST — filtre + recherche + tri + pagination
            // -------------------------------------------------------
            public async Task<(IEnumerable<Assignment> Items, int Total)> GetAsync(
                int? studentId,
                int? teacherId,
                string? statut,
                string? search,
                string? sortBy,
                bool desc,
                int page,
                int pageSize,
                CancellationToken ct = default)
            {
                var q = _db.Assignments.AsQueryable();

                // ---- Filtres ----
                if (studentId.HasValue)
                    q = q.Where(a => a.StudentId == studentId.Value);

                if (teacherId.HasValue)
                    q = q.Where(a => a.TeacherId == teacherId.Value);

                if (!string.IsNullOrWhiteSpace(statut))
                    q = q.Where(a => a.Statut == statut);

                // ---- Search ----
                if (!string.IsNullOrWhiteSpace(search))
                {
                    var s = search.Trim().ToLower();
                    q = q.Where(a =>
                        a.Matiere.ToLower().Contains(s) ||
                        a.Description.ToLower().Contains(s)
                    );
                }

                // ---- Tri ----
                q = sortBy?.ToLower() switch
                {
                    "datelimite" => desc ? q.OrderByDescending(a => a.DateLimite)
                                         : q.OrderBy(a => a.DateLimite),

                    "createdat" => desc ? q.OrderByDescending(a => a.CreatedAt)
                                        : q.OrderBy(a => a.CreatedAt),

                    _ => desc ? q.OrderByDescending(a => a.CreatedAt)
                              : q.OrderBy(a => a.CreatedAt)
                };

                // ---- Pagination ----
                var total = await q.CountAsync(ct);

                var items = await q
                    .Skip((page - 1) * pageSize)
                    .Take(pageSize)
                    .ToListAsync(ct);

                return (items, total);
            }

            // -------------------------------------------------------
            // GET BY ID
            // -------------------------------------------------------
            public async Task<Assignment?> GetByIdAsync(int id, CancellationToken ct = default)
            {
                return await _db.Assignments.FirstOrDefaultAsync(a => a.Id == id, ct);
            }

            // -------------------------------------------------------
            // ADD
            // -------------------------------------------------------
            public async Task AddAsync(Assignment entity, CancellationToken ct = default)
            {
                await _db.Assignments.AddAsync(entity, ct);
            }

            // -------------------------------------------------------
            // UPDATE
            // -------------------------------------------------------
            public Task UpdateAsync(Assignment entity, CancellationToken ct = default)
            {
                _db.Assignments.Update(entity);
                return Task.CompletedTask;
            }

            // -------------------------------------------------------
            // DELETE
            // -------------------------------------------------------
            public Task DeleteAsync(Assignment entity, CancellationToken ct = default)
            {
                _db.Assignments.Remove(entity);
                return Task.CompletedTask;
            }

            // -------------------------------------------------------
            // SAVE CHANGES
            // -------------------------------------------------------
            public async Task<bool> SaveChangesAsync(CancellationToken ct = default)
            {
                return (await _db.SaveChangesAsync(ct)) > 0;
            }
        }
    }

}
