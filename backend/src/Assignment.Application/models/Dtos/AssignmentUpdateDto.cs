using System.ComponentModel.DataAnnotations;

namespace AsseigmentApi.src.Assignment.Application.models.Dtos
{
    public class AssignmentUpdateDto
    {
        [Required]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Matiere { get; set; } = string.Empty;

        [Required]
        [MaxLength(1000)]
        public string Description { get; set; } = string.Empty;

        [Required]
        public DateTimeOffset DateLimite { get; set; }

        public int? StudentId { get; set; }

        [Required]
        public int TeacherId { get; set; }

        [Required]
        [MaxLength(50)]
        public string Statut { get; set; } = "pending";
    }
}
