import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ReactNode } from 'react';

export interface StudentRow {
    fullName: string;
    birthDate: string;
    averageGrade: number;
    phoneNumber?: string;
    adress?: string;
    behavior?: string;
}

export interface ColumnType {
    title: string;
    dataIndex: string;
    key: string;
    sorter?: (a: StudentRow, b: StudentRow) => number;
    render?: (text: string, record: StudentRow) => ReactNode;
}

interface ColumnState {
    columns: ColumnType[];
}

const defaultColumns: ColumnType[] = [
    {
        title: 'ФИО',
        dataIndex: 'fullName',
        key: 'fullName',
        sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
        title: 'Дата рождения',
        dataIndex: 'birthDate',
        key: 'birthDate',
        sorter: (a, b) =>
            new Date(a.birthDate).getTime() -
            new Date(b.birthDate).getTime(),
    },
    {
        title: 'Средний балл',
        dataIndex: 'averageGrade',
        key: 'averageGrade',
        sorter: (a, b) => a.averageGrade - b.averageGrade,
    }
];

const optionalColumn: ColumnType[]=[
    {
        title: 'Номер телефона',
        dataIndex: 'phoneNumber',
        key: 'phoneNumber',
    },
    {
        title: 'Адрес',
        dataIndex: 'adress',
        key: 'adress',
    },
    {
        title: 'Поведение',
        dataIndex: 'behavior',
        key: 'behavior',
    },
]

const initialState: ColumnState = {
    columns: defaultColumns,
};

const columnSlice = createSlice({
    name: 'columns',
    initialState,
    reducers: {
        setColumns: (state, action: PayloadAction<ColumnType[]>) => {
            state.columns = action.payload;
        },
        resetColumns: (state) => {
            state.columns = defaultColumns;
        },
        setVisibleColumns: (state, action: PayloadAction<string[]>) => {
            const visibleOptional = optionalColumn.filter(col =>
                action.payload.includes(col.dataIndex)
            );

            state.columns = [...defaultColumns, ...visibleOptional];
        },
        addColumn: (state, action: PayloadAction<{ title: string }>) => {
            const { title } = action.payload;

            const newColumn: ColumnType = {
                title,
                dataIndex: title,
                key: title,
            };
            state.columns.push(newColumn);
        },
    },
});

export const {
    setColumns,
    resetColumns,
    setVisibleColumns,
    addColumn,
} = columnSlice.actions;

export default columnSlice.reducer;
