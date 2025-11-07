import { createAsyncThunk } from "@reduxjs/toolkit";
import type { TodoType } from "../../types/TodoType";
import { API_URL } from "../../constants/api";

export const fetchTodos = createAsyncThunk("todos/fetch", async () => {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error("Failed to delete todo");
  }
  return (await res.json()) as TodoType[];
});

export const addTodo = createAsyncThunk<TodoType, string>(
  "todos/add",
  async (title: string) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      throw new Error("Failed to add todo");
    }
    return (await res.json()) as TodoType;
  }
);

export const deleteTodo = createAsyncThunk(
  "todos/delete",
  async (id: number) => {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      throw new Error("Failed to delete todo");
    }
    return id;
  }
);

export const updateTodo = createAsyncThunk(
  "todos/update",
  async ({ id, title }: { id: number; title: string }) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      throw new Error("Failed to update todo");
    }
    return (await res.json()) as TodoType;
  }
);
