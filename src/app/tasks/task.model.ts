import { InjectionToken, Provider } from '@angular/core';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

type TasksStatusOptions = {
  value: 'open' | 'in-progress' | 'done';
  taskStatus: TaskStatus;
  text: string;
}[];

export const TASKS_STATUS_OPTIONS = new InjectionToken<TasksStatusOptions>(
  'tasks-status-options',
);

export const tasksStatusOptions: TasksStatusOptions = [
  {
    value: 'open',
    taskStatus: 'OPEN',
    text: 'Open',
  },

  {
    value: 'in-progress',
    taskStatus: 'IN_PROGRESS',
    text: 'In-Progress',
  },

  {
    value: 'done',
    taskStatus: 'DONE',
    text: 'Completed',
  },
];

export const tasksStatusOptionsProvider: Provider = {
  provide: TASKS_STATUS_OPTIONS,
  useValue: tasksStatusOptions,
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}

// export type Task = {
//   id: string;
//   title: string;
//   description: string;
//   status: TaskStatus;
// };
