import { Component, computed, inject, signal } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
import { tasksServiceToken } from '../../../main';
import {
  TASKS_STATUS_OPTIONS,
  tasksStatusOptionsProvider,
} from '../task.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
  providers: [tasksStatusOptionsProvider],
})
export class TasksListComponent {
  private tasksService = inject(tasksServiceToken);

  private selectedFilter = signal<string>('all');

  taskStatusOptions = inject(TASKS_STATUS_OPTIONS);

  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.tasksService
          .allTasks()
          .filter((task) => task.status === 'OPEN');

      case 'in-progress':
        return this.tasksService
          .allTasks()
          .filter((task) => task.status === 'IN_PROGRESS');

      case 'done':
        return this.tasksService
          .allTasks()
          .filter((task) => task.status === 'DONE');

      default:
        return this.tasksService.allTasks();
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
