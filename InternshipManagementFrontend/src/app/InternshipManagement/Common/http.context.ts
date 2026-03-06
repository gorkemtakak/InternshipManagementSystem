import { HttpContext, HttpContextToken } from '@angular/common/http';

export const DISABLE_INTERCEPTOR = new HttpContextToken<boolean>(() => false);
