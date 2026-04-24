export interface Task {
  _id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskContextState {
  tasks: Task[] | null;
}

export type TaskAction =
  | { type: "SET_TASKS"; payload: Task[] }
  | { type: "CREATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: Task }
  | { type: "UPDATE_TASK"; payload: Task };

export interface TaskFormData {
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  completed?: boolean;
}
