import TaskCard from "./TaskCard";
import { TaskStatus } from "../types/task.types";
import type { ProjectTaskResponse } from "../types/task.types";

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: ProjectTaskResponse[];
  headerClass: string;
  onEdit: (task: ProjectTaskResponse) => void;
  onDelete: (id: number) => void;
  onDragStart: (task: ProjectTaskResponse) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (status: TaskStatus) => void;
  emptyMessage?: string;
}

export default function TaskColumn({
  title,
  status,
  tasks,
  headerClass,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  emptyMessage = "No tasks in this section",
}: TaskColumnProps) {
  return (
    <div className="col-md-4">
      <div
        className="card h-100"
        onDragOver={onDragOver}
        onDrop={() => onDrop(status)}
      >
        <div className={`card-header ${headerClass}`}>
          <h5 className="mb-0">
            {title} ({tasks.length})
          </h5>
        </div>
        <div className="card-body" style={{ minHeight: "500px" }}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onDragStart={onDragStart}
            />
          ))}
          {tasks.length === 0 && (
            <div className="text-center text-muted py-5">
              <p>{emptyMessage}</p>
              <small>
                {status === TaskStatus.ToDo
                  ? "Drag tasks here or create a new one"
                  : status === TaskStatus.Done
                  ? "Drag completed tasks here"
                  : "Drag tasks here"}
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
