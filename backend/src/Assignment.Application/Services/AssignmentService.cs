using AsseigmentApi.src.Assignment.Application.Interfaces;
using AsseigmentApi.src.Assignment.Application.Mapper.AssignmentsService.Application.Mapper;
using AsseigmentApi.src.Assignment.Application.models.Dtos;

namespace AsseigmentApi.src.Assignment.Application.Services
{
    public class AssignmentService : IAssignmentService
    {
        private readonly IAssignmentRepository _repo;

        public AssignmentService(IAssignmentRepository repo)
        {
            _repo = repo;
        }

        // ---------------------------------------------
        // GET list avec filtres + search + tri + pagination
        // ---------------------------------------------
        public async Task<(IEnumerable<AssignmentReadDto> Items, int Total)> GetAsync(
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
            var (entities, total) = await _repo.GetAsync(
                studentId,
                teacherId,
                statut,
                search,
                sortBy,
                desc,
                page,
                pageSize,
                ct
            );

            var dtoList = AssignmentMapper.ToReadDtoList(entities);

            return (dtoList, total);
        }

        // ---------------------------------------------
        // GET by Id
        // ---------------------------------------------
        public async Task<AssignmentReadDto?> GetByIdAsync(int id, CancellationToken ct = default)
        {
            var entity = await _repo.GetByIdAsync(id, ct);
            if (entity == null)
                return null;

            return AssignmentMapper.ToReadDto(entity);
        }

        // ---------------------------------------------
        // CREATE
        // ---------------------------------------------
        public async Task<AssignmentReadDto> CreateAsync(AssignmentCreateDto dto, CancellationToken ct = default)
        {
            var entity = AssignmentMapper.ToEntity(dto);

            await _repo.AddAsync(entity, ct);
            await _repo.SaveChangesAsync(ct);

            return AssignmentMapper.ToReadDto(entity);
        }

        // ---------------------------------------------
        // UPDATE
        // ---------------------------------------------
        public async Task<AssignmentReadDto?> UpdateAsync(int id, AssignmentUpdateDto dto, CancellationToken ct = default)
        {
            if (id != dto.Id)
                return null; // le controller gérera ça (BadRequest)

            var entity = await _repo.GetByIdAsync(id, ct);
            if (entity == null)
                return null;

            AssignmentMapper.ApplyUpdate(entity, dto);

            await _repo.UpdateAsync(entity, ct);
            await _repo.SaveChangesAsync(ct);

            return AssignmentMapper.ToReadDto(entity);
        }

        // ---------------------------------------------
        // DELETE
        // ---------------------------------------------
        public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
        {
            var entity = await _repo.GetByIdAsync(id, ct);
            if (entity == null)
                return false;

            await _repo.DeleteAsync(entity, ct);
            return await _repo.SaveChangesAsync(ct);
        }
    }
}
