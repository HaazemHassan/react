export const TaskStatus = {
  ToDo: 1,
  InProgress: 2,
  Done: 3,
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export interface ProjectTaskResponse {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  projectId: number;
}

export interface CreateProjectTaskRequest {
  title: string;
  description: string;
  projectId: number;
}

export interface UpdateProjectTaskRequest {
  title: string;
  description: string;
}

export interface UpdateTaskStatusRequest {
  status: TaskStatus;
}
