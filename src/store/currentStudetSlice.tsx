import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Student {
    fullName: string;
    birthDate: string;
    averageGrade: number;
    subjects: { name: string; grade: number }[];
    clubs: string[];
}

interface CurrentStudentState {
    currentStudent: Student | null;
}

const initialState: CurrentStudentState = {
    currentStudent: null,
};

const currentStudentSlice = createSlice({
    name: 'currentStudent',
    initialState,
    reducers: {
        setCurrentStudent: (state, action: PayloadAction<Student>) => {
            state.currentStudent = action.payload;
        }
    },
});

export const { setCurrentStudent } =
    currentStudentSlice.actions;
export default currentStudentSlice.reducer;
