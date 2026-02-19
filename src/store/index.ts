import { configureStore } from '@reduxjs/toolkit';
import boardsReducer from './reducers/boardsSlice';
import tasksReducer from './reducers/tasksSlice';
import columnsReducer from './reducers/columnsSlice';

export const store = configureStore({
  reducer: {
    boards: boardsReducer,
    tasks: tasksReducer,
    columns: columnsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
