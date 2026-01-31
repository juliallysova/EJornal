import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Student {
    fullName: string;
    birthDate: string;
    averageGrade: number;
    subjects: string[];
    clubs: string[];
}

interface Subclass {
    name:string;
    students: Student[];
}

interface Class {
  classNumber: string;
  subclasses: Subclass[];
}

interface StudentsState {
  classes: Class[];
}


const initialState: StudentsState = {
    classes: JSON.parse(localStorage.getItem('classes') || '[]'),
}

const studentsSlice = createSlice({
    name:"students",
    initialState,
    reducers:{
        setStudents: (state,action: PayloadAction<Class[]>)=> {
            state.classes = action.payload
            localStorage.setItem('classes',JSON.stringify(action.payload))
        }
    }
})


export const {setStudents} = studentsSlice.actions;
export default studentsSlice.reducer