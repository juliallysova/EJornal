import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./StudentsSlice";
import columnReducer from './columnSlice'
import currentStudentReducer from "./currentStudetSlice";

export const store = configureStore({
    reducer: {
        students: studentsReducer,
        columns: columnReducer,
        currentStudent: currentStudentReducer
    }
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;