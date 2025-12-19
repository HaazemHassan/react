import { useState } from "react";
import { AxiosError } from "axios";
import { taskService } from "../services/task.service";
import TaskForm from "./TaskForm";
import type { CreateProjectTaskRequest } from "../types/task.types";

interface CreateTaskModalProps {
  show: boolean;
  projectId: number;
  onClose: () => void;
  onTaskCreated: () => void;
}

export default function CreateTaskModal({
  show,
  projectId,
  onClose,
  onTaskCreated,
}: CreateTaskModalProps) {
  const [formData, setFormData] = useState<CreateProjectTaskRequest>({
    title: "",
    description: "",
    projectId,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await taskService.create(formData);
      setFormData({ title: "", description: "", projectId });
      onTaskCreated();
      onClose();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        const errorData = err.response?.data;

        if (errorData?.errors) {
          const errorMessages = Object.values(errorData.errors).flat();
          setError(errorMessages.join("\n"));
        } else {
          setError(errorData?.title || "Failed to create task");
        }
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({ title: "", description: "", projectId });
    setError("");
    onClose();
  };

  if (!show) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Create New Task</h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <TaskForm
                  formData={formData}
                  onInputChange={handleInputChange}
                  error={error}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClose}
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
                      Creating...
                    </>
                  ) : (
                    "Create Task"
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
