import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/auth.service";
import { projectService } from "../services/project.service";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import CreateProjectModal from "../components/CreateProjectModal";
import EditProjectModal from "../components/EditProjectModal";
import type { ProjectResponse } from "../types/project.types";

export default function Dashboard() {
  const BASE_URL = import.meta.env.VITE_API_ORIGIN || "";
  const navigate = useNavigate();
  const [user, setUser] = useState<{
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  } | null>(null);
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectResponse | null>(
    null
  );

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(currentUser);
      loadProjects();
    }
  }, [navigate]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await projectService.getAll();
      setProjects(data);
    } catch (err) {
      console.error("Error loading projects:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project: ProjectResponse) => {
    setEditingProject(project);
    setShowEditModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await projectService.delete(id);
        loadProjects();
      } catch (err) {
        console.error("Error deleting project:", err);
      }
    }
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingProject(null);
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar user={user} />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>My Projects</h2>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            + Add New Project
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="alert alert-info">
            No projects yet. Create your first project to get started!
          </div>
        ) : (
          <div className="row">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                baseUrl={BASE_URL}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      <CreateProjectModal
        show={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onProjectCreated={loadProjects}
      />

      <EditProjectModal
        show={showEditModal}
        project={editingProject}
        onClose={handleCloseEditModal}
        onProjectUpdated={loadProjects}
      />
    </>
  );
}
