import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentOverviewComponent } from './student.overview.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertServiceModule } from '../Common/alert-service/alert-service.module';
import { StudentApiService } from './student.api.service';
import { StudentService } from './student.service';
import { StudentAnnouncementComponent } from './student.Announcements';
import { StudentInternhsipBookFlowComponent } from './student.InternshipBookFlow';
import { StudentInternshiBookComponent } from './student.InternshipBook';
import { StudentInternshipBookForm1Component } from './student.InternshipBookForm1';
import { StudentInternshipBookForm2Component } from './student.InternshipBookForm2';
import { StudentInternshipProgressComponent } from './student.InternshipProgress';
import { StudentInternshipWritingComponent } from './student.InternshipWriting';
import { StudentProfilePageComponent } from './student.ProfilePage';
import { RouterModule } from '@angular/router';
import { routes } from '../../app.routes';
import { MatTooltip } from '@angular/material/tooltip';

@NgModule({
  declarations: [
    StudentOverviewComponent,
    StudentAnnouncementComponent,
    StudentInternhsipBookFlowComponent,
    StudentInternshiBookComponent,
    StudentInternshipBookForm1Component,
    StudentInternshipBookForm2Component,
    StudentInternshipProgressComponent,
    StudentInternshipWritingComponent,
    StudentProfilePageComponent,
  ],
  imports: [
    MatTooltip,
    CommonModule,
    ReactiveFormsModule,
    AlertServiceModule,
    RouterModule.forChild(routes),
    FormsModule,
  ],
  providers: [StudentApiService, StudentService],
})
export class StudentModule {
  routes = [
    { path: '', component: StudentOverviewComponent },

    {
      path: 'student-announcement',
      component: StudentAnnouncementComponent,
    },
    {
      path: 'student-internshipBook',
      component: StudentInternshiBookComponent,
    },
    {
      path: 'student-internshipBookFlow',
      component: StudentInternhsipBookFlowComponent,
    },
    {
      path: 'student-internshipBookForm1',
      component: StudentInternshipBookForm1Component,
    },
    {
      path: 'student-internshipBookForm2',
      component: StudentInternshipBookForm2Component,
    },
    {
      path: 'student-internshipProgress',
      component: StudentInternshipProgressComponent,
    },
    {
      path: 'student-internshipWriting',
      component: StudentInternshipWritingComponent,
    },
    { path: 'student-profilePage', component: StudentProfilePageComponent },
  ];
}
