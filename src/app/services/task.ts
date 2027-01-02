import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description:string;
  priority:string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [];
  private nextTaskId = 1;

  constructor() {
    this.loadTasks();
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(
    title: string,
    description: string,
    priority:string
  ): void {

    
    if (title.trim() === '') return;

    const newTask: Task = {
      id: this.nextTaskId++,
      title: title.trim(),
      description: description.trim(),
      priority:priority,
      completed: false
    };

    this.tasks.push(newTask);
    this.saveTasks();
  }

  deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    this.saveTasks();
  }

  toggleTask(taskId: number): void {
    const task = this.tasks.find(task => task.id === taskId);

    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
    }
  }

  updateTask(taskId: number, title: string): void {
    if (title.trim() === '') return;

    const task = this.tasks.find(task => task.id === taskId);

    if (task) {
      task.title = title.trim();
      this.saveTasks();
    }
  }

  clearCompletedTasks(): void {
    this.tasks = this.tasks.filter(task => !task.completed);
    this.saveTasks();
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  private loadTasks(): void {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      const loadedTasks:Task[] = JSON.parse(savedTasks);

      this.tasks = loadedTasks.map(
        task => ({
          ...task,
          description:task.description ?? '',
          priority:task.priority ?? 'Medium'
        })
      );

       this.nextTaskId = this.tasks.length > 0
      ? Math.max(...this.tasks.map(task => task.id)) + 1
      : 1;  
    }
  }
}