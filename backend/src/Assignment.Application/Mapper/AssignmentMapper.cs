namespace AsseigmentApi.src.Assignment.Application.Mapper
{
    using AsseigmentApi.src.Assignment.Application.models.Dtos;
  
    using Assignment.Domain.Entities;

    namespace AssignmentsService.Application.Mapper
    {
        public static class AssignmentMapper
        {
            // -------------------------------
            // Convert Entity -> ReadDto
            // -------------------------------
            public static AssignmentReadDto ToReadDto(Assignment entity)
            {
                return new AssignmentReadDto
                {
                    Id = entity.Id,
                    Matiere = entity.Matiere,
                    Description = entity.Description,
                    DateLimite = entity.DateLimite,
                    StudentId = entity.StudentId,
                    TeacherId = entity.TeacherId,
                    Statut = entity.Statut,
                    CreatedAt = entity.CreatedAt,
                    UpdatedAt = entity.UpdatedAt
                };
            }

            // -------------------------------
            // Convert CreateDto -> Entity
            // -------------------------------
            public static Assignment ToEntity(AssignmentCreateDto dto)
            {
                return new Assignment
                {
                    Matiere = dto.Matiere,
                    Description = dto.Description,
                    DateLimite = dto.DateLimite,
                    StudentId = dto.StudentId,
                    TeacherId = dto.TeacherId,
                    Statut = string.IsNullOrWhiteSpace(dto.Statut) ? "pending" : dto.Statut!,
                    CreatedAt = DateTimeOffset.UtcNow,
                    UpdatedAt = DateTimeOffset.UtcNow
                };
            }

            // -------------------------------
            // Apply UpdateDto -> Entity (update existing object)
            // -------------------------------
            public static void ApplyUpdate(Assignment entity, AssignmentUpdateDto dto)
            {
                entity.Matiere = dto.Matiere;
                entity.Description = dto.Description;
                entity.DateLimite = dto.DateLimite;
                entity.StudentId = dto.StudentId;
                entity.TeacherId = dto.TeacherId;
                entity.Statut = dto.Statut;
                entity.UpdatedAt = DateTimeOffset.UtcNow;
            }

            // -------------------------------
            // Convert IEnumerable<Entity> → IEnumerable<ReadDto>
            // -------------------------------
            public static IEnumerable<AssignmentReadDto> ToReadDtoList(IEnumerable<Assignment> assignments)
            {
                return assignments.Select(a => ToReadDto(a));
            }
        }
    }

}
