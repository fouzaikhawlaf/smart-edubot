using AsseigmentApi.src.Assignment.Application.models.Dtos;

namespace AsseigmentApi.src.Assignment.Application.Services
{
    public interface IAssignmentService
    {
        Task<(IEnumerable<AssignmentReadDto> Items, int Total)> GetAsync(
            int? studentId,
            int? teacherId,
            string? statut,
            string? search,
            string? sortBy,
            bool desc,
            int page,
            int pageSize,
            CancellationToken ct = default);

        Task<AssignmentReadDto?> GetByIdAsync(int id, CancellationToken ct = default);

        Task<AssignmentReadDto> CreateAsync(AssignmentCreateDto dto, CancellationToken ct = default);

        Task<AssignmentReadDto?> UpdateAsync(int id, AssignmentUpdateDto dto, CancellationToken ct = default);

        Task<bool> DeleteAsync(int id, CancellationToken ct = default);
    }
}
