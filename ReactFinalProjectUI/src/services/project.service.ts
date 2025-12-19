import { api } from './api.service';
import type { ProjectResponse, CreateProjectRequest, UpdateProjectRequest } from '../types/project.types';

class ProjectService {
  async getAll(): Promise<ProjectResponse[]> {
    const response = await api.get<ProjectResponse[]>('/Projects');
    return response.data;
  }

  async getById(id: number): Promise<ProjectResponse> {
    const response = await api.get<ProjectResponse>(`/Projects/${id}`);
    return response.data;
  }

  async create(data: CreateProjectRequest): Promise<ProjectResponse> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    if (data.logo) {
      formData.append('logo', data.logo);
    }

    const response = await api.post<ProjectResponse>('/Projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async update(id: number, data: UpdateProjectRequest): Promise<ProjectResponse> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    if (data.logo) {
      formData.append('logo', data.logo);
    }

    const response = await api.put<ProjectResponse>(`/Projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/Projects/${id}`);
  }
}

export const projectService = new ProjectService();
