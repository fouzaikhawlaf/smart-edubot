
namespace AsseigmentApi.src.Assignment.Application.Interfaces
{ 

    using Assignment.Domain.Entities;

    public interface IAssignmentRepository
    {
        Task<(IEnumerable<Assignment> Items, int Total)> GetAsync(
            int? studentId,
            int? teacherId,
            string? statut,
            string? search,
            string? sortBy,
            bool desc,
            int page,
            int pageSize,
            CancellationToken ct = default
        );

        Task<Assignment?> GetByIdAsync(int id, CancellationToken ct = default);

        Task AddAsync(Assignment entity, CancellationToken ct = default);

        Task UpdateAsync(Assignment entity, CancellationToken ct = default);

        Task DeleteAsync(Assignment entity, CancellationToken ct = default);

        Task<bool> SaveChangesAsync(CancellationToken ct = default);
    }
}
