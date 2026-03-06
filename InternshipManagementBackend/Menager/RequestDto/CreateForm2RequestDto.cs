using Domain;

namespace Menager.RequestDto
{
    public class CreateForm2RequestDto
    {
        public Guid StudentId { get; set; }
        public Guid InternshipId { get; set; }
        public string Description { get; set; }
    }
}
