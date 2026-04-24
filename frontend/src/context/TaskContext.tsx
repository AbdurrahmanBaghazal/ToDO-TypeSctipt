import { createContext, useReducer, type Dispatch, type ReactNode } from "react";
import type { TaskAction, TaskContextState } from "../types/task";

type TasksContextValue = TaskContextState & {
  dispatch: Dispatch<TaskAction>;
};

export const TasksContext = createContext<TasksContextValue | null>(null);

export const tasksReducer = (
  state: TaskContextState,
  action: TaskAction
): TaskContextState => {
  switch (action.type) {
    case "SET_TASKS":
      return { tasks: action.payload };
    case "CREATE_TASK":
      return { tasks: state.tasks ? [action.payload, ...state.tasks] : [action.payload] };
    case "DELETE_TASK":
      return {
        tasks: state.tasks ? state.tasks.filter((task) => task._id !== action.payload._id) : [],
      };
    case "UPDATE_TASK":
      return {
        tasks: state.tasks
          ? state.tasks.map((task) =>
              task._id === action.payload._id ? action.payload : task
            )
          : [],
      };
    default:
      return state;
  }
};

export const TasksContextProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(tasksReducer, {
    tasks: null,
  });

  return (
    <TasksContext.Provider value={{ ...state, dispatch }}>
      {children}
    </TasksContext.Provider>
  );
};
