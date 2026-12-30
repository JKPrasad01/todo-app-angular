import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-details',
  imports: [],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails implements OnInit{

  taskId: string | null = null;

  constructor(private route:ActivatedRoute){}

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
  }
}
