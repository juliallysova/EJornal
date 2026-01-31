import { useNavigate, useParams } from 'react-router';
import '../TargetClass/TargetClass.css';
import { useSelector } from 'react-redux';
import { Breadcrumb, Button, Layout, Table, theme } from 'antd';
import type { TableColumnsType, TableProps } from 'antd';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import gear from '../../assets/gear.svg';
import { useState } from 'react';
import ModalPage from '../ModalPage/ModalPage';
import { StudentRow, ColumnType } from '../../store/columnSlice';


export type DataType = StudentRow & {
    key: number | string;
};

export default function TargetClass() {

    const { classNumber, subclassName } = useParams<{
        classNumber: string;
        subclassName: string;
    }>();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const { Content } = Layout;

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const navigate = useNavigate();

    const classes = useSelector((state: any) => state.students.classes);
    const reduxColumns = useSelector((state: any) => state.columns.columns);


    const currentClass = classes.find(
        (el: any) => el.classNumber === classNumber
    );

    const currentSubclass = currentClass.subclasses.find(
        (sub: any) => sub.name === subclassName
    );

    

    const handleOpenSettings = () => {
        setIsDrawerOpen(true);
    };

    const handleCloseSettings = () => {
        setIsDrawerOpen(false);
    };

    const data: DataType[] = currentSubclass.students.map(
        (student: any, index: number) => ({
            key: index,
            fullName: student.fullName,
            birthDate: student.birthDate,
            averageGrade: student.averageGrade,
            phoneNumber: student.phoneNumber,
            adress: student.adress,
            behavior: student.behavior,
        })
    );

const columns: ColumnType[] = reduxColumns.map((col: ColumnType) => {
    if (col.dataIndex !== 'fullName') return col;

    return {
        ...col,
        render: (text: string, record: DataType) => {
            const student = currentSubclass?.students.find(
                s => s.fullName === record.fullName && s.birthDate === record.birthDate
            );

            if (!student) return text;

            return (
                <span
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                        navigate(
                            `/class/${classNumber}/${subclassName}/student`,
                            { state: { student } }
                        )
                    }
                >
                    {text}
                </span>
            );
        },
    };
});



    const onChange: TableProps<DataType>['onChange'] = (
        pagination,
        filters,
        sorter,
        extra
    ) => {
        console.log('params', pagination, filters, sorter, extra);
    };

    return (
        <Layout>
            <Header />
            <Content className="targetpage_content">
                <Breadcrumb
                    className="targetpage_breadcrumb"
                    items={[
                        { title: `Home`, onClick: () => navigate(`/main`) },
                        {
                            title: `Класс ${classNumber}`,
                            onClick: () => navigate(`/class/${classNumber}`),
                        },
                        { title: `Подкласс ${subclassName}` },
                    ]}
                />
                <div
                    className="targetpage"
                    style={{
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    <h1>
                        Класс {classNumber}, подклас {subclassName}
                    </h1>
                    <img
                        className="gear_icon"
                        src={gear}
                        alt="gear-icon"
                        onClick={handleOpenSettings}
                        style={{ cursor: 'pointer' }}
                    />
                    <ModalPage
                        open={isDrawerOpen}
                        onClose={handleCloseSettings}
                    />
                    <Table<DataType>
                        columns={columns}
                        dataSource={data}
                        onChange={onChange}
                    />

                    <Button
                        onClick={() => navigate(`/class/${classNumber}`)}
                        style={{ marginTop: 20 }}
                    >
                        Назад к подклассам
                    </Button>
                </div>
            </Content>
            <Footer />
        </Layout>
    );
}
