// src/store/reducers/boardsSlice.ts
import { createSlice } from '@reduxjs/toolkit';

interface Board {
  id: string;
  name: string;
}

interface BoardsState {
  boards: Board[];
  activeBoardId: string | null;
}

const initialState: BoardsState = {
  boards: [{ id: 'board-1', name: 'Project Tracker' }],
  activeBoardId: 'board-1',
};

const boardsSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    setActiveBoard(state, action) {
      state.activeBoardId = action.payload;
    },
    addBoard(state, action) {
      state.boards.push(action.payload);
    },
  },
});

export const { setActiveBoard, addBoard } = boardsSlice.actions;
export default boardsSlice.reducer;
