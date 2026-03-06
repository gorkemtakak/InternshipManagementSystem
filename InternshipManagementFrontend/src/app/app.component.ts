import { Component, inject } from '@angular/core';
import { AdminModule } from './InternshipManagement/admin/admin.module';
import { AdvisorModule } from './InternshipManagement/advisor/advisor.module';
import { AlertServiceModule } from './InternshipManagement/Common/alert-service/alert-service.module';
import { HttpService } from './InternshipManagement/Common/http.service';
import { LoginModule } from './InternshipManagement/login/login.module';
import { PersonelModule } from './InternshipManagement/personel/personel.module';
import { StudentModule } from './InternshipManagement/student/student.module';
import { provideRouter, RouterModule, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';
import { LoginComponent } from './InternshipManagement/login/login.component';
import { InstutitionAdvisorModule } from './InternshipManagement/instutition-advisor/instutition-advisor.module';

@Component({
  selector: 'app-root',
  imports: [
    LoginModule,
    AlertServiceModule,
    PersonelModule,
    AdvisorModule,
    StudentModule,
    AdminModule,
    RouterModule,
    RouterOutlet,
    InstutitionAdvisorModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [HttpService, LoginComponent],
})
export class AppComponent {
  constructor() {}
}
