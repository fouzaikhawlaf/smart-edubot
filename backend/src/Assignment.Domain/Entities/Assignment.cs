namespace AsseigmentApi.src.Assignment.Domain.Entities
{
    public class Assignment
    {
        public int Id { get; set; }
        public string Matiere { get; set; } = default!;
        public string Description { get; set; } = default!;
        public DateTimeOffset DateLimite { get; set; }
        public int? StudentId { get; set; }
        public int TeacherId { get; set; }
        public string Statut { get; set; } = "pending"; // pending|done|late
        public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
        public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    }
}
