import type { TodoType } from "./TodoType";

export type TodosState = {
  data: TodoType[];
  loading: boolean;
  error?: string;
};