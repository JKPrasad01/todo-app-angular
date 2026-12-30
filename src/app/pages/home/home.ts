
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../services/task';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(
    private taskService: TaskService,
    private router:Router
  ) {}

  searchText: string = '';
  taskInput: string = '';
  filter: string = 'all';

  editingTaskId: number | null = null;
  editTaskInput: string = '';

  // Get all tasks from TaskService
  get tasks(): Task[] {
    return this.taskService.getTasks();
  }

  // Filter tasks by status and search text
  get filteredTasks(): Task[] {
    let result = this.tasks;

    if (this.filter === 'active') {
      result = result.filter(task => !task.completed);
    } else if (this.filter === 'completed') {
      result = result.filter(task => task.completed);
    }

    if (this.searchText.trim() !== '') {
      result = result.filter(task =>
        task.title.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        )
      );
    }

    return result;
  }

  // Task statistics
  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  // Add task
  addTask(): void {
    this.taskService.addTask(this.taskInput);
    this.taskInput = '';
  }

  // Start editing
  startEdit(task: Task): void {
    this.editingTaskId = task.id;
    this.editTaskInput = task.title;
  }

  // Cancel editing
  cancelEdit(): void {
    this.editingTaskId = null;
    this.editTaskInput = '';
  }

  // Update task
  updateTask(): void {
    if (this.editingTaskId === null) return;

    this.taskService.updateTask(
      this.editingTaskId,
      this.editTaskInput
    );

    this.cancelEdit();
  }

  // Delete task
  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
  }

  // Mark task as completed or pending
  toggleTask(taskId: number): void {
    this.taskService.toggleTask(taskId);
  }

  // Remove all completed tasks
  clearCompletedTasks(): void {
    this.taskService.clearCompletedTasks();
  }

  viewTask(taskId: number):void{
    this.router.navigate(['/tasks',taskId]);
  }
}
