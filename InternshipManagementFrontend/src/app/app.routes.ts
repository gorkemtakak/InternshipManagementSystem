import { Routes } from '@angular/router';
import { AdminOverviewComponent } from './InternshipManagement/admin/admin.overview.component';
import { AdminProfilePageComponent } from './InternshipManagement/admin/admin.ProfilePage';
import { AdminUserPage1Component } from './InternshipManagement/admin/admin.UserPage1';
import { AdminUserPage2Component } from './InternshipManagement/admin/admin.UserPage2';
import { AdvisorAnnouncementAddPageComponent } from './InternshipManagement/advisor/advisor.AnnouncementAddPage';
import { AdvisorAnnouncementPage1Component } from './InternshipManagement/advisor/advisor.AnnouncementPage1';
import { AdvisorInternshipBookPage1Component } from './InternshipManagement/advisor/advisor.InternshipBookPage1';
import { AdvisorInternshipBookPage2Component } from './InternshipManagement/advisor/advisor.InternshipBookPage2';
import { AdvisorInternshipBookPage3Component } from './InternshipManagement/advisor/advisor.InternshipBookPage3';
import { AdvisorInternshipBookPage4Component } from './InternshipManagement/advisor/advisor.InternshipBookPage4';
import { AdvisorInternshipBookPage5Component } from './InternshipManagement/advisor/advisor.InternshipBookPage5';
import { AdvisorOverviewComponent } from './InternshipManagement/advisor/advisor.overview.component';
import { Form4Component } from './InternshipManagement/instutition-advisor/form4.component';
import { LoginComponent } from './InternshipManagement/login/login.component';
import { PersonelOverviewComponent } from './InternshipManagement/personel/personel.overview.component';
import { StudentAnnouncementComponent } from './InternshipManagement/student/student.Announcements';
import { StudentInternshiBookComponent } from './InternshipManagement/student/student.InternshipBook';
import { StudentInternhsipBookFlowComponent } from './InternshipManagement/student/student.InternshipBookFlow';
import { StudentInternshipBookForm1Component } from './InternshipManagement/student/student.InternshipBookForm1';
import { StudentInternshipBookForm2Component } from './InternshipManagement/student/student.InternshipBookForm2';
import { StudentInternshipProgressComponent } from './InternshipManagement/student/student.InternshipProgress';
import { StudentInternshipWritingComponent } from './InternshipManagement/student/student.InternshipWriting';
import { StudentOverviewComponent } from './InternshipManagement/student/student.overview.component';
import { StudentProfilePageComponent } from './InternshipManagement/student/student.ProfilePage';
import { AdvisorProfilePageComponent } from './InternshipManagement/advisor/advisor.ProfilePage';
import { FormListPage1Component } from './InternshipManagement/advisor/FormListPage1';
import { FormListPage2Component } from './InternshipManagement/advisor/FormListPage2';
import { PersonelProfileComponent } from './InternshipManagement/personel/personel.profile';
import { SgkApplicationPage1Component } from './InternshipManagement/personel/sgk.application.page1';
import { SgkApplicationPage2Component } from './InternshipManagement/personel/sgk.application.page2';
import { SgkApplicationPage3Component } from './InternshipManagement/personel/sgk.application.page3';
import { ApproveRejectComponent } from './InternshipManagement/instutition-advisor/approve-reject';
import { InternhsipBookComponent } from './InternshipManagement/instutition-advisor/internshipBook.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'admin-overview',
    component: AdminOverviewComponent,
  },
  {
    path: 'advisor-overview',
    component: AdvisorOverviewComponent,
  },
  {
    path: 'student-overview',
    component: StudentOverviewComponent,
  },
  {
    path: 'personel-overview',
    component: PersonelOverviewComponent,
  },
  {
    path: 'instutitionAdvisor-overview',
    component: Form4Component,
  },
  {
    path: 'admin-page1',
    component: AdminUserPage1Component,
  },
  {
    path: 'admin-page2',
    component: AdminUserPage2Component,
  },
  {
    path: 'admin-profile',
    component: AdminProfilePageComponent,
  },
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
  {
    path: 'advisor-announcementCreate',
    component: AdvisorAnnouncementAddPageComponent,
  },
  {
    path: 'advisor-announcementPage',
    component: AdvisorAnnouncementPage1Component,
  },
  {
    path: 'advisor-internshipBookPage1',
    component: AdvisorInternshipBookPage1Component,
  },
  {
    path: 'advisor-internshipBookPage2',
    component: AdvisorInternshipBookPage2Component,
  },
  {
    path: 'advisor-internshipBookPage3',
    component: AdvisorInternshipBookPage3Component,
  },
  {
    path: 'advisor-internshipBookPage4',
    component: AdvisorInternshipBookPage4Component,
  },
  {
    path: 'advisor-internshipBookPage5',
    component: AdvisorInternshipBookPage5Component,
  },
  { path: 'advisor-profilePage', component: AdvisorProfilePageComponent },
  { path: 'advisor-formListPage1', component: FormListPage1Component },
  { path: 'advisor-formListPage2', component: FormListPage2Component },
  { path: 'personel-profilePage', component: PersonelProfileComponent },
  {
    path: 'personel-applicationPage1',
    component: SgkApplicationPage1Component,
  },
  {
    path: 'personel-applicationPage2',
    component: SgkApplicationPage2Component,
  },
  {
    path: 'personel-applicationPage3',
    component: SgkApplicationPage3Component,
  },
  {
    path: 'instutitionAdvisor-approveReject',
    component: ApproveRejectComponent,
  },
  {
    path: 'instutitionAdvisor-internshipBook',
    component: InternhsipBookComponent,
  },
];
