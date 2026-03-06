using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class InstutitionAdvisor
    {
        public Guid Id { get; private set; }
        public string Email { get; private set; }
        public string InstutitionName { get; private set; }
        public string Password { get; private set; }
        private InstutitionAdvisor()
        {

        }
        public InstutitionAdvisor(string instutitionName, string email, string password)
        {
            Id = Guid.NewGuid();
            Email = email;
            Password = password;
            InstutitionName = instutitionName;
            Email = email;
        }
        public void UpdateInstutitionAdvisor(string instutitionName, string email, string password)
        {
            Password = password;
            InstutitionName = instutitionName;
            Email = email;
        }

    }
}
