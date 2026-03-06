namespace Domain
{
    public class Form2
    {
        private Form2()
        {
            
        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public Student Student { get; private set; }
        public Internship Internship { get; private set; }
        public Guid InternshipId { get; private set; }
        public string Description { get; private set; }
        public Form2(Guid studentId, Guid internshipId, string description)
        {
            Id = Guid.NewGuid();
            StudentId = studentId;
            InternshipId = internshipId;
            Description = description;

        }
    }
}
