import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  taskInput: string = '';

  tasks: string[] = [];

  addTask(){

    if(this.taskInput.trim()===''){
      return;
    }
    this.tasks.push(this.taskInput.trim());
  }

  deleteTask(index:number){
    this.tasks.splice(index,1);
  }
}
