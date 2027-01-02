
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { TaskService, Task } from '../../services/task';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  taskForm!: FormGroup;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private fb: FormBuilder
  ) {

    // Create Reactive Form using FormBuilder
    this.taskForm = this.fb.group({

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          noWhiteSpaceValidator
        ]
      ],

      description: [''],

      priority: [
        'Medium',
        Validators.required
      ]

    });
  }

  searchText: string = '';

  filter: string = 'all';

  editingTaskId: number | null = null;

  editTaskInput: string = '';

  // Get all tasks
  get tasks(): Task[] {
    return this.taskService.getTasks();
  }

  // Filter tasks by status and search text
  get filteredTasks(): Task[] {

    let result = this.tasks;

    if (this.filter === 'active') {
      result = result.filter(task => !task.completed);
    } 
    else if (this.filter === 'completed') {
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

  // Add task using Reactive Form
  addTask(): void {

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formData = this.taskForm.getRawValue();

    this.taskService.addTask(
      formData.title,
      formData.description,
      formData.priority
    );

    this.taskForm.reset({
      title: '',
      description: '',
      priority: 'Medium'
    });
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

  // Toggle task completion
  toggleTask(taskId: number): void {
    this.taskService.toggleTask(taskId);
  }

  // Clear completed tasks
  clearCompletedTasks(): void {
    this.taskService.clearCompletedTasks();
  }

  // Navigate to task details
  viewTask(taskId: number): void {
    this.router.navigate(['/tasks', taskId]);
  }
}


function noWhiteSpaceValidator(
  control:AbstractControl
): ValidationErrors | null{

  const value = control.value;

  if(typeof value === 'string' && value.trim().length ===0){
    return {whitespace:true};
  }
  return null;
}