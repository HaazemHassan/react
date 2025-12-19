import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { taskService } from "../services/task.service";
import { projectService } from "../services/project.service";
import { authService } from "../services/auth.service";
import Navbar from "../components/Navbar";
import TaskColumn from "../components/TaskColumn";
import CreateTaskModal from "../components/CreateTaskModal";
import EditTaskModal from "../components/EditTaskModal";
import { TaskStatus } from "../types/task.types";
import type { ProjectTaskResponse } from "../types/task.types";
import type { ProjectResponse } from "../types/project.types";

export default function ProjectTasks() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [user] = useState(authService.getCurrentUser());
  const [project, setProject] = useState<ProjectResponse | null>(null);
  const [tasks, setTasks] = useState<ProjectTaskResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState<ProjectTaskResponse | null>(
    null
  );
  const [draggedTask, setDraggedTask] = useState<ProjectTaskResponse | null>(
    null
  );

  useEffect(() => {
    if (projectId) {
      loadProjectAndTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const loadProjectAndTasks = async () => {
    try {
      setLoading(true);
      const [projectData, tasksData] = await Promise.all([
        projectService.getById(Number(projectId)),
        taskService.getAllByProject(Number(projectId)),
      ]);
      setProject(projectData);
      setTasks(tasksData);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task: ProjectTaskResponse) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await taskService.delete(id);
        loadProjectAndTasks();
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    }
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingTask(null);
  };

  const handleDragStart = (task: ProjectTaskResponse) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (newStatus: TaskStatus) => {
    if (!draggedTask || draggedTask.status === newStatus) {
      setDraggedTask(null);
      return;
    }

    try {
      await taskService.updateStatus(draggedTask.id, { status: newStatus });
      loadProjectAndTasks();
    } catch (err) {
      console.error("Error updating task status:", err);
    } finally {
      setDraggedTask(null);
    }
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter((task) => task.status === status);
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">Project not found</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar user={user} />

      <div className="container mt-4">
        <div className="mb-3">
          <button
            className="btn btn-link text-decoration-none p-0"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Projects
          </button>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>{project.name}</h2>
            <p className="text-muted">{project.description}</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            + Add New Task
          </button>
        </div>

        <div className="row g-3">
          <TaskColumn
            title="To Do"
            status={TaskStatus.ToDo}
            tasks={getTasksByStatus(TaskStatus.ToDo)}
            headerClass="bg-secondary text-white"
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />

          <TaskColumn
            title="In Progress"
            status={TaskStatus.InProgress}
            tasks={getTasksByStatus(TaskStatus.InProgress)}
            headerClass="bg-warning text-dark"
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />

          <TaskColumn
            title="Done"
            status={TaskStatus.Done}
            tasks={getTasksByStatus(TaskStatus.Done)}
            headerClass="bg-success text-white"
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        </div>
      </div>

      <CreateTaskModal
        show={showCreateModal}
        projectId={Number(projectId)}
        onClose={() => setShowCreateModal(false)}
        onTaskCreated={loadProjectAndTasks}
      />

      <EditTaskModal
        show={showEditModal}
        task={editingTask}
        onClose={handleCloseEditModal}
        onTaskUpdated={loadProjectAndTasks}
      />
    </>
  );
}
