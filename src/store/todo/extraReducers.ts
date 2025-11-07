import type { ActionReducerMapBuilder, PayloadAction } from "@reduxjs/toolkit";
import type { TodosState } from "../../types/TodosState";
import { addTodo, deleteTodo, fetchTodos, updateTodo } from "./todosThunks";
import type { TodoType } from "../../types/TodoType";

export const fetchDataReducer = (
  builder: ActionReducerMapBuilder<TodosState>
) => {
  builder
    .addCase(fetchTodos.pending, (state) => {
      state.loading = true;
    })
    .addCase(
      fetchTodos.fulfilled,
      (state, action: PayloadAction<TodoType[]>) => {
        state.loading = false;
        state.data = action.payload;
      }
    )
    .addCase(fetchTodos.rejected, (state, action) => {
      state.loading = false;
      state.error = String(action.error.message || "");
    });
};

export const storeDataReducer = (
  builder: ActionReducerMapBuilder<TodosState>
) => {
  builder
    .addCase(addTodo.pending, (state) => {
      console.log("pending");
      state.loading = true;
    })
    .addCase(addTodo.fulfilled, (state, action) => {
      console.log("fulfilled");
      state.data.push(action.payload);
      state.loading = false;
    })
    .addCase(addTodo.rejected, (state, action) => {
      console.log("rejected");
      state.loading = false;
      state.error = String(action.error.message || "");
    });
};

export const deleteDataReducer = (
  builder: ActionReducerMapBuilder<TodosState>
) => {
  builder
    .addCase(deleteTodo.pending, (state) => {
      state.loading = true;
    })
    .addCase(deleteTodo.fulfilled, (state, action) => {
      state.data = state.data.filter(
        (item: TodoType) => item.id !== action.payload
      );
      state.loading = false;
    })
    .addCase(deleteTodo.rejected, (state, action) => {
      state.loading = false;
      state.error = String(action.error.message || "");
    });
};

export const updateDataReducer = (
  builder: ActionReducerMapBuilder<TodosState>
) => {
  builder
    .addCase(updateTodo.pending, (state) => {
      state.loading = true;
    })
    .addCase(updateTodo.rejected, (state, action) => {
      state.loading = false;
      state.error = String(action.error.message || "");
    })
    .addCase(updateTodo.fulfilled, (state, action) => {
      state.data = state.data.map((item: TodoType) =>
        item.id === action.payload.id ? action.payload : item
      );
      state.loading = false;
    });
};
