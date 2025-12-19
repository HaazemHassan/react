import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { projectService } from "../services/project.service";
import ProjectForm from "./ProjectForm";
import type {
  ProjectResponse,
  CreateProjectRequest,
} from "../types/project.types";

interface EditProjectModalProps {
  show: boolean;
  project: ProjectResponse | null;
  onClose: () => void;
  onProjectUpdated: () => void;
}

export default function EditProjectModal({
  show,
  project,
  onClose,
  onProjectUpdated,
}: EditProjectModalProps) {
  const [formData, setFormData] = useState<CreateProjectRequest>({
    name: "",
    description: "",
    logo: null,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description,
        logo: null,
      });
      setError("");
    }
  }, [project]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        logo: e.target.files[0],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;

    setError("");
    setSubmitting(true);

    try {
      await projectService.update(project.id, formData);
      onProjectUpdated();
      onClose();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        const errorData = err.response?.data;

        if (errorData?.errors) {
          const errorMessages = Object.values(errorData.errors).flat();
          setError(errorMessages.join("\n"));
        } else {
          setError(errorData?.title || "Failed to update project");
        }
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!show || !project) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Project</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <ProjectForm
                  formData={formData}
                  onInputChange={handleInputChange}
                  onFileChange={handleFileChange}
                  error={error}
                  isEdit={true}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Updating...
                    </>
                  ) : (
                    "Update Project"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
}
