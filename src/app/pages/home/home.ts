import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Task{
  title:string;
  completed:boolean;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {


  taskInput: string = '';

  filter: string ="all";

  tasks: Task[] = [];

  addTask(){

    if(this.taskInput.trim()===''){
      return;
    }
    
    const newTask:Task = {
      title:this.taskInput.trim(),
      completed:false
    };

    this.tasks.push(newTask);

    this.taskInput= '';
  }

  deleteTask(index:number){
    this.tasks.splice(index,1);
  }

  toggleTask(index:number){

    this.tasks[index].completed = !this.tasks[index].completed;
  }

  get filteredTasks(): Task[]{

    if(this.filter==='active'){
      return this.tasks.filter(task=> !task.completed);
    }

    if(this.filter === 'completed'){
      return this.tasks.filter(task=> task.completed);
    }

    return this.tasks;
    
  }

  get totalTasks(): number{
    return this.tasks.length;
  }

  get completedTasks(): number{
    return this.tasks.filter(task=>task.completed).length;
  }

  get pendingTasks(): number{
    return this.tasks.filter(task=> !task.completed).length;
  }
  
}
