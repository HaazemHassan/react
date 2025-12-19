import type { ProjectTaskResponse } from "../types/task.types";

interface TaskCardProps {
  task: ProjectTaskResponse;
  onEdit: (task: ProjectTaskResponse) => void;
  onDelete: (id: number) => void;
  onDragStart: (task: ProjectTaskResponse) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onDragStart,
}: TaskCardProps) {
  return (
    <div
      className="card mb-3 shadow-sm"
      draggable
      onDragStart={() => onDragStart(task)}
      style={{ cursor: "grab" }}
    >
      <div className="card-body">
        <h6 className="card-title">{task.title}</h6>
        <p className="card-text small text-muted">{task.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">
            {new Date(task.createdAt).toLocaleDateString()}
          </small>
          <div>
            <button
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => onEdit(task)}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
