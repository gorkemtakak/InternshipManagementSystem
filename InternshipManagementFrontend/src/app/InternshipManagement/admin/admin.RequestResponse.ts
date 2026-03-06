export interface CreateAdminRequest {
  name: string;
  surname: string;
  email: string;
  password: string;
  adminId: number;
}

export interface UpdateAdminRequest {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  adminId: string;
}

export interface CreateStudentRequest {
  id: string;
  advisorId: number;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
  studentSchoolId: number;
}

export interface CreatePersonelRequest {
  name: string;
  surname: string;
  email: string;
  title: string;
  department: string;
  password: string;
  personelSchoolId: number;
}

export interface CreateAdvisorRequest {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
  advisorSchoolId: number;
}

export interface GetStudentAdvisorAndPersonelCountResponse {
  studentCount: number;
  personelCount: number;
  advisorCount: number;
}

export interface GetAdminResponse {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  adminId: number;
}

export interface GetEveryoneForAdmin {
  id: string;
  name: string;
  surname: string;
  department: string;
  schoolId: number;
  email: string;
  userType: string;
  advisorId?: number;
}

export interface UpdateStudentRequest {
  id: string;
  studentId: string;
  advisorId: number;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
  studentSchoolId: number;
  isActive: boolean;
}

export interface UpdateAdvisorRequest {
  id: string;
  advisorId: number;
  advisorSystemId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
}

export interface UpdatePersonelRequest {
  id: string;
  name: string;
  surname: string;
  email: string;
  title: string;
  department: string;
  password: string;
}
