export interface ProjectResponse {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  logoPath: string | null;
  userId: string;
  taskCount: number;
}

export interface CreateProjectRequest {
  name: string;
  description: string;
  logo?: File | null;
}

export interface UpdateProjectRequest {
  name: string;
  description: string;
  logo?: File | null;
}
