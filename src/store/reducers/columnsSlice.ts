import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Column {
  id: string;
  name: string;
}

interface ColumnsState {
  columns: Column[];
}

const initialState: ColumnsState = {
  columns: [
    { id: 'todo', name: 'To Do' },
    { id: 'inprogress', name: 'In Progress' },
    { id: 'completed', name: 'Completed' },
  ],
};

const columnsSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    addColumn(state, action: PayloadAction<Column>) {
      state.columns.push(action.payload);
    },
    renameColumn(state, action: PayloadAction<{ id: string; name: string }>) {
      const column = state.columns.find(c => c.id === action.payload.id);
      if (column) column.name = action.payload.name;
    },
    removeColumn(state, action: PayloadAction<string>) {
      state.columns = state.columns.filter(c => c.id !== action.payload);
    },
  },
});

export const { addColumn, renameColumn, removeColumn } = columnsSlice.actions;
export default columnsSlice.reducer;
