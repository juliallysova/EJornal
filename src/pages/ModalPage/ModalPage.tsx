import React, { useEffect, useState } from 'react';
import { Button, Drawer, Input, Space, Checkbox, Divider } from 'antd';
import type { DrawerProps, CheckboxProps } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addColumn, resetColumns, setVisibleColumns } from '../../store/columnSlice';
import { RootState } from '../../store/store'; 


interface ModalPageProps {
    open: boolean;
    onClose: () => void;
}

const CheckboxGroup = Checkbox.Group;

const plainOptions = [
    { label: 'Номер телефона', value: 'phoneNumber' },
    { label: 'Адрес', value: 'adress' },
    { label: 'Поведение', value: 'behavior' }
];

const ModalPage: React.FC<ModalPageProps> = ({ open, onClose }) => {
    const dispatch = useDispatch()
    const columns = useSelector((state:RootState) => state.columns.columns);

    const size: DrawerProps['size'] = 'default';

    const [checkedList, setCheckedList] = useState<string[]>([]);

    const [newColumnName, setNewColumnName] = useState<string>('')


    useEffect(() => {
        const optionalColumnKeys = ['phoneNumber', 'adress', 'behavior'];
        const currentOptionalColumns = columns.filter(col => 
            optionalColumnKeys.includes(col.key)
        );
        setCheckedList(currentOptionalColumns.map(col => col.key));
    }, [columns]);

        const addNewColumn = () => {
        if (newColumnName.trim()) {
            dispatch(addColumn({ title: newColumnName }));
            setNewColumnName('');
        }
    }

    const handleClearColumns = () => {
        dispatch(resetColumns());
        setCheckedList([]);
    }

        const handleCheckboxChange = (list: string[]) => {
        setCheckedList(list);
        dispatch(setVisibleColumns(list));
    };

    const handleCheckAllChange: CheckboxProps['onChange'] = (e) => {
        const allOptionalKeys = plainOptions.map(option => option.value);
        if (e.target.checked) {
            setCheckedList(allOptionalKeys);
            dispatch(setVisibleColumns(allOptionalKeys));
        } else {
            setCheckedList([]);
            dispatch(setVisibleColumns([]));
        }
    };


    const checkAll = plainOptions.length === checkedList.length;
    const indeterminate = checkedList.length > 0 && checkedList.length < plainOptions.length;

    return (
        <Drawer
            title="Настройки"
            placement="right"
            size={size}
            onClose={onClose}
            open={open}
            extra={
                <Space>
                    <Button onClick={onClose}>Закрыть</Button>
                </Space>
            }
        >
            <input type="text" name="" id="" />
            <Button>Найти</Button>
            <Checkbox
                indeterminate={indeterminate}
                onChange={handleCheckAllChange}
                checked={checkAll}
            >
                Check all
            </Checkbox>
            <Divider />
            <Input 
                type="text" 
                placeholder='Введите название колонки'
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                onPressEnter={addNewColumn}
            />
            <CheckboxGroup
                options={plainOptions}
                value={checkedList}
                onChange={handleCheckboxChange}
            />
            <Button onClick={addNewColumn}>Добавить</Button>
            <Button onClick={handleClearColumns}>Скрыть</Button>
        </Drawer>
    );
};

export default ModalPage;

