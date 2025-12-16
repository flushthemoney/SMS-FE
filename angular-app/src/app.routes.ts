import { Routes } from "@angular/router";
import { RegisterComponent } from "./components/register/register.component";
import { LoginComponent } from "./components/login/login.component";
import { StudentListComponent } from "./components/student-list/student-list.component";
import { AuthGuard } from "./guards/auth.guard";

export const routes: Routes = [
  { path: "", redirectTo: "/login", pathMatch: "full" },
  { path: "register", component: RegisterComponent },
  { path: "login", component: LoginComponent },
  {
    path: "students",
    component: StudentListComponent,
    canActivate: [AuthGuard],
  },
  { path: "**", redirectTo: "/login" },
];
