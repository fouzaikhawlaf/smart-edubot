namespace AsseigmentApi.src.Assignment.Application.models.Dtos
{
    public class AssignmentReadDto
    {
        public int Id { get; set; }

        public string Matiere { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTimeOffset DateLimite { get; set; }

        public int? StudentId { get; set; }

        public int TeacherId { get; set; }

        public string Statut { get; set; } = string.Empty;

        public DateTimeOffset CreatedAt { get; set; }

        public DateTimeOffset UpdatedAt { get; set; }
    }
}
