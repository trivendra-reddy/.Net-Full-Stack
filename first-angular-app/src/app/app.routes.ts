import { Routes } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { StudentDetails } from './student-details/student-details';
import { Student } from './student/student';


export const routes: Routes = [
    {path:"",component:Footer},
    {path:"header",component:Header},
    {path:"student",component:Student},
    {path:"studentDetails",component:StudentDetails}
];
