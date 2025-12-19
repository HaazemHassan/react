import { api } from './api.service';
import type {
  ProjectTaskResponse,
  CreateProjectTaskRequest,
  UpdateProjectTaskRequest,
  UpdateTaskStatusRequest,
} from '../types/task.types';

class TaskService {
  async getById(id: number): Promise<ProjectTaskResponse> {
    const response = await api.get<ProjectTaskResponse>(`/ProjectTasks/${id}`);
    return response.data;
  }

  async getAllByProject(projectId: number): Promise<ProjectTaskResponse[]> {
    const response = await api.get<ProjectTaskResponse[]>(`/ProjectTasks/project/${projectId}`);
    return response.data;
  }

  async create(data: CreateProjectTaskRequest): Promise<ProjectTaskResponse> {
    const response = await api.post<ProjectTaskResponse>('/ProjectTasks', data);
    return response.data;
  }

  async update(id: number, data: UpdateProjectTaskRequest): Promise<ProjectTaskResponse> {
    const response = await api.put<ProjectTaskResponse>(`/ProjectTasks/${id}`, data);
    return response.data;
  }

  async updateStatus(id: number, data: UpdateTaskStatusRequest): Promise<ProjectTaskResponse> {
    const response = await api.patch<ProjectTaskResponse>(`/ProjectTasks/${id}/status`, data);
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/ProjectTasks/${id}`);
  }
}

export const taskService = new TaskService();
