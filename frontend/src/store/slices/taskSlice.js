import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const fetchTasks = createAsyncThunk('tasks/fetch', async () => {
  const response = await axios.get(`${API_URL}/tasks`, getHeaders());
  return response.data.data;
});

export const createTask = createAsyncThunk('tasks/create', async (data) => {
  const response = await axios.post(`${API_URL}/tasks`, data, getHeaders());
  return response.data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }) => {
  const response = await axios.put(`${API_URL}/tasks/${id}`, data, getHeaders());
  return response.data;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await axios.delete(`${API_URL}/tasks/${id}`, getHeaders());
  return id;
});

const taskSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload);
      });
  }
});

export default taskSlice.reducer;
