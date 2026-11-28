import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { LoginForm } from './auth/login-form/login-form';
import { RegisterForm } from './auth/register-form/register-form';
import { AuthGuard } from './auth/guard/auth-interceptor';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', loadComponent: () => import('./page/dashboard/dashboard').then((c) => c.Dashboard) },
            { path: 'admissionExam', loadComponent: () => import('./features/admission-exam/components/admision-exam').then((ae) => ae.AdmisionExam)},
            { path: 'admissionExam/:careerId', loadComponent: () => import('./features/admission-exam/components/admision-exam').then((ae) => ae.AdmisionExam)},
            { path: 'associations/applicant/confirm/:identityUserId', loadComponent: () => import('./features/admission-exam/components/associations-applicant-confirm').then(ac => ac.AssociationsApplicantConfirm)},            
            { path: 'users', loadComponent: () => import('./features/users/components/user-list').then((u) => u.UserList), canActivate: [AuthGuard]},
            { path: 'roles', loadComponent: () => import('./features/roles/components/role-list').then((r) => r.RoleList), canActivate: [AuthGuard]}
        ]
    },
    {
        path: 'login', component: LoginForm
    },
    {
        path: 'login/:status', component: LoginForm
    },
    {
        path: 'login/:status/:careerId', component: LoginForm
    },
    {
        path: 'register', component: RegisterForm
    },
    {
        path: 'register/:status', component: RegisterForm
    },
    {
        path: 'register/:status/:careerId', component: RegisterForm
    },
    {
        path: '**',
        redirectTo: 'dashboard' 
    }
];
