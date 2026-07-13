import { Routes } from '@angular/router';
import { Dashboard } from './Components/dashboard/dashboard';
import { UploadDoc } from './Components/upload-doc/upload-doc';
import { Profile } from './Components/profile/profile';
import { Analysis } from './Components/analysis/analysis';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'upload-doc', component: UploadDoc },
  { path: 'analysis', component: Analysis },
  { path: 'profile', component: Profile },
];
