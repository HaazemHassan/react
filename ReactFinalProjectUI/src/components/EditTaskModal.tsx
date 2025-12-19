import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { taskService } from "../services/task.service";
import TaskForm from "./TaskForm";
import type { ProjectTaskResponse } from "../types/task.types";

interface EditTaskModalProps {
  show: boolean;
  task: ProjectTaskResponse | null;
  onClose: () => void;
  onTaskUpdated: () => void;
}

export default function EditTaskModal({
  show,
  task,
  onClose,
  onTaskUpdated,
}: EditTaskModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
      });
      setError("");
    }
  }, [task]);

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
    if (!task) return;

    setError("");
    setSubmitting(true);

    try {
      await taskService.update(task.id, formData);
      onTaskUpdated();
      onClose();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        const errorData = err.response?.data;

        if (errorData?.errors) {
          const errorMessages = Object.values(errorData.errors).flat();
          setError(errorMessages.join("\n"));
        } else {
          setError(errorData?.title || "Failed to update task");
        }
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!show || !task) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Task</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <TaskForm
                  formData={formData}
                  onInputChange={handleInputChange}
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
                    "Update Task"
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
