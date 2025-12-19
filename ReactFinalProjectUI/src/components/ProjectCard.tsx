import { useNavigate } from "react-router-dom";
import type { ProjectResponse } from "../types/project.types";

interface ProjectCardProps {
  project: ProjectResponse;
  baseUrl: string;
  onEdit: (project: ProjectResponse) => void;
  onDelete: (id: number) => void;
}

export default function ProjectCard({
  project,
  baseUrl,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/projects/${project.id}/tasks`);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(project);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(project.id);
  };

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm">
        {project.logoPath && (
          <img
            src={baseUrl + project.logoPath}
            className="card-img-top"
            alt={project.name}
            style={{
              height: "200px",
              objectFit: "cover",
              cursor: "pointer",
            }}
            onClick={handleCardClick}
          />
        )}
        <div
          className="card-body"
          style={{ cursor: "pointer" }}
          onClick={handleCardClick}
        >
          <h5 className="card-title">{project.name}</h5>
          <p className="card-text">{project.description}</p>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <small className="text-muted">
              {project.taskCount} {project.taskCount === 1 ? "task" : "tasks"}
            </small>
            <div>
              <button
                className="btn btn-sm btn-outline-primary me-2"
                onClick={handleEdit}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
        <div className="card-footer text-muted">
          <small>
            Created: {new Date(project.createdAt).toLocaleDateString()}
          </small>
        </div>
      </div>
    </div>
  );
}
