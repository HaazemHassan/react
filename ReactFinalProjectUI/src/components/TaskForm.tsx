import type { CreateProjectTaskRequest } from "../types/task.types";

interface TaskFormProps {
  formData: CreateProjectTaskRequest | { title: string; description: string };
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  error?: string;
  isEdit?: boolean;
}

export default function TaskForm({
  formData,
  onInputChange,
  error,
  isEdit = false,
}: TaskFormProps) {
  return (
    <>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label htmlFor={isEdit ? "edit-title" : "title"} className="form-label">
          Task Title
        </label>
        <input
          type="text"
          className="form-control"
          id={isEdit ? "edit-title" : "title"}
          name="title"
          value={formData.title}
          onChange={onInputChange}
          required
          placeholder="Enter task title"
        />
      </div>

      <div className="mb-3">
        <label
          htmlFor={isEdit ? "edit-description" : "description"}
          className="form-label"
        >
          Description
        </label>
        <textarea
          className="form-control"
          id={isEdit ? "edit-description" : "description"}
          name="description"
          value={formData.description}
          onChange={onInputChange}
          required
          rows={3}
          placeholder="Enter task description"
        ></textarea>
      </div>
    </>
  );
}
