using Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class Form1
    {
        private Form1()
        {
            
        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public Student Student { get; private set; }
        public Internship Internship { get; private set; }
        public Guid InternshipId { get; private set; }
        public Assesment Q1 { get; private set; }
        public int Q1Id
        { get; private set; }
        public Assesment Q2 { get; private set; }
        public int Q2Id
        { get; private set; }
        public Assesment Q3 { get; private set; }
        public int Q3Id
        { get; private set; }
        public Assesment Q4 { get; private set; }
        public int Q4Id
        { get; private set; }
        public Assesment Q5 { get; private set; }
        public int Q5Id
        { get; private set; }
        public Assesment Q6 { get; private set; }
        public int Q6Id
        { get; private set; }
        public Assesment Q7 { get; private set; }

        public int Q7Id
        { get; private set; }
        public Assesment Q8 { get; private set; }

        public int Q8Id
        { get; private set; }
        public string Q9 { get; private set; }
        public string Q10 { get; private set; }
        public string Q11 { get; private set; }
        public string Q12 { get; private set; }
        public string Q13 { get; private set; }
        public string Q14 { get; private set; }
        public string Q15 { get; private set; }
        public Form1(Guid studentId, Guid internshipId, int q1, int q2, int q3, int q4, int q5, int q6, int q7, int q8, string q9, string q10, string q11, string q12, string q13, string q14, string q15)
        {
            Id = Guid.NewGuid();
            StudentId = studentId;
            InternshipId = internshipId;
            Q1Id = q1;
            Q2Id = q2;
            Q3Id = q3;
            Q4Id = q4;
            Q5Id = q5;
            Q6Id = q6;
            Q7Id = q7;
            Q8Id = q8;
            Q9 = q9;
            Q10 = q10;
            Q11 = q11;
            Q12 = q12;
            Q13 = q13;
            Q14 = q14;
            Q15 = q15;
        }
        

    }
}
