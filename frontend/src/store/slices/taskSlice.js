import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../axios/axiosInstance";

export const getTasks = createAsyncThunk(
  "/tasks/get",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/tasks");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "error while getting tasks"
      );
    }
  }
);

export const createTask = createAsyncThunk("/tasks/create",async (data,{rejectWithValue}) => {
    try {
        const res = await axiosInstance.post('/tasks', data);
        return res.data;
    } catch (error) {
        return rejectWithValue(
            error?.response?.data || "error while getting tasks"
          );
    }
})

export const deleteTask = createAsyncThunk('/tasks/delete',async (id,{rejectWithValue}) => {
    try {
        const res = await axiosInstance.delete(`/tasks/${id}`);
         return res.data;
    } catch (error) {
        return rejectWithValue(error?.response?.data || "error while deleting task")
    }
})

export const updateTask = createAsyncThunk('/tasks/update', async(data, {rejectWithValue}) => {
    try {
        const res = await axiosInstance.put(`/tasks/${data?.id}`,data);
        return res.data;
    } catch (error) {
       return rejectWithValue(error?.response?.data || "error while updating task") 
    }
})

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.tasks = action.payload?.data?.tasks;
        state.loading = false;
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTask.pending,(state,action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled,(state,action) => {
        state.tasks = action?.payload?.tasks,
        state.loading = false;
        state.error = null;
      })
      .addCase(createTask.rejected, (state,action) => {
        state.loading = false;
        state.error = action.payload.error;
      }).
      addCase(deleteTask.pending,(state,action) => {
        state.loading = true; 
        state.error = action?.payload?.error
      })
      .addCase(deleteTask.fulfilled,(state,action) => {
        state.loading = false;
        state.error = null
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(updateTask.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled,(state,action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = null;
      })
  },
});

export default taskSlice.reducer;
