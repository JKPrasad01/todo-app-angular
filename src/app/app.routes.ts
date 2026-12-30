import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TaskDetails } from './pages/task-details/task-details';

export const routes: Routes = [

    {path:'',component: Home,pathMatch:'full'},
    // {path:'about',component:About},
    {path:'tasks/:id',component:TaskDetails}
];
