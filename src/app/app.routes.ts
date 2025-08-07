import { Routes } from '@angular/router';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { TeamsComponent } from './teams/teams.component';

export const routes: Routes = [
    {path: "dashboard", component: UserDashboardComponent},
    {path: "teams", component: TeamsComponent},
    {path: "", redirectTo: "dashboard", pathMatch: "full"},
    {path: "**", component: PageNotFoundComponent}
];
