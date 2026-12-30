import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Task{
  id:number;
  title:string;
  completed:boolean;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{

  searchText: string = '';

  nextTaskId: number = 1;

  taskInput: string = '';

  filter: string ="all";

  tasks: Task[] = [];

  editingTaskId: number | null = null;

  editingTaskInput: string = '';

  addTask(){

    if(this.taskInput.trim()===''){
      return;
    }
    
    const newTask:Task = {
      id:this.nextTaskId++,
      title:this.taskInput.trim(),
      completed:false
    };

    this.tasks.push(newTask);

    this.taskInput= '';
    this.saveTasks();
  }

  deleteTask(taskId:number){
    this.tasks = this.tasks.filter(task=>taskId !== task.id);
  }

  toggleTask(taskId:number){

    const task = this.tasks.find(task => task.id === taskId);

    if(task){
      task.completed = !task.completed;
    }
  }

  get filteredTasks(): Task[]{

    let result = this.tasks;

    if(this.filter==='active'){
      result = this.tasks.filter(task=> !task.completed);
    }
    else if(this.filter === 'completed'){
      result = this.tasks.filter(task=> task.completed);
    }

    if(this.searchText.trim() !==''){
      result = result.filter(task => 
        task.title.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        )
      );
    }

    return result;
    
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

  startEdit(task:Task){

    this.editingTaskId = task.id;
    this.editingTaskInput = task.title;
  }

  updateTask(){
    if(this.editingTaskInput.trim()==='' || this.editingTaskId === null){
      return;
    }

    const task = this.tasks.find(task=>task.id === this.editingTaskId);
    
    if(task){
      task.title = this.editingTaskInput.trim();
    }

    this.cancelEdit();
  }

  cancelEdit(){
    this.editingTaskId=null;
    this.editingTaskInput='';
  }
  clearCompletedTasks(){
    this.tasks = this.tasks.filter(task => !task.completed);
  }

  saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(this.tasks));
  }

  ngOnInit(): void {
    const savedTasks = localStorage.getItem('tasks');

    if(savedTasks){
      this.tasks = JSON.parse(savedTasks);
    }
  }

}
