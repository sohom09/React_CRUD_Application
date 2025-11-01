import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axiosConfig";

export const fetchStudents = createAsyncThunk("students/fetch", async () => {
  const res = await api.get("/students");
  return res.data;
});

export const addStudent = createAsyncThunk("students/add", async (s) => {
  const res = await api.post("/students", s);
  return res.data;
});

export const updateStudent = createAsyncThunk("students/update", async ({ id, student }) => {
  await api.put(`/students/${id}`, student);
  return { id, ...student };
});

export const deleteStudent = createAsyncThunk("students/delete", async (id) => {
  await api.delete(`/students/${id}`);
  return id;
});

const slice = createSlice({
  name: "students",
  initialState: { list: [] },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchStudents.fulfilled, (s, a) => { s.list = a.payload; })
     .addCase(addStudent.fulfilled, (s, a) => { s.list.push(a.payload); })
     .addCase(updateStudent.fulfilled, (s, a) => { s.list = s.list.map(st => st.id === a.payload.id ? a.payload : st); })
     .addCase(deleteStudent.fulfilled, (s, a) => { s.list = s.list.filter(st => st.id !== a.payload); });
  }
});

export default slice.reducer;
