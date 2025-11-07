import { createSlice } from "@reduxjs/toolkit";
import type { TodosState } from "../../types/TodosState";
import {
  deleteDataReducer,
  fetchDataReducer,
  storeDataReducer,
  updateDataReducer,
} from "./extraReducers";


// loading = true on initial state to show loader on first fetch?
const initialState: TodosState = { 
  data: [],
  loading: false,
  error: '',
 };

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    fetchDataReducer(builder);
    storeDataReducer(builder);
    deleteDataReducer(builder);
    updateDataReducer(builder);
  },
});

export default todosSlice.reducer;
