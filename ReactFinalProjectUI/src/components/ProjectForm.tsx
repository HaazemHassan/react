import type { CreateProjectRequest } from "../types/project.types";

interface ProjectFormProps {
  formData: CreateProjectRequest;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  isEdit?: boolean;
}

export default function ProjectForm({
  formData,
  onInputChange,
  onFileChange,
  error,
  isEdit = false,
}: ProjectFormProps) {
  return (
    <>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label
          htmlFor={isEdit ? "edit-name" : "name"}
          className="form-label"
        >
          Project Name
        </label>
        <input
          type="text"
          className="form-control"
          id={isEdit ? "edit-name" : "name"}
          name="name"
          value={formData.name}
          onChange={onInputChange}
          required
          placeholder="Enter project name"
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
          placeholder="Enter project description"
        ></textarea>
      </div>

      <div className="mb-3">
        <label
          htmlFor={isEdit ? "edit-logo" : "logo"}
          className="form-label"
        >
          Project Logo (Optional)
        </label>
        <input
          type="file"
          className="form-control"
          id={isEdit ? "edit-logo" : "logo"}
          name="logo"
          onChange={onFileChange}
          accept="image/*"
        />
        {isEdit && (
          <small className="form-text text-muted">
            Leave empty to keep current logo
          </small>
        )}
      </div>
    </>
  );
}
