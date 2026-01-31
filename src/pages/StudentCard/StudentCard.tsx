import '../StudentCard/StudentCard.css';
import { Breadcrumb, Layout, Table, Button, Tag, Alert, Spin } from 'antd';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { useNavigate, useParams, useLocation } from 'react-router';
import { useEffect, useState } from 'react';

interface StudentSubject {
    name: string;
    grade: number;
}

interface Student {
    fullName: string;
    birthDate: string;
    averageGrade: number;
    subjects: StudentSubject[];
    clubs: string[];
}

export default function StudentCard() {
    const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);

    const { Content } = Layout;
    const navigate = useNavigate();
    const location = useLocation();

    const params = useParams<{
        classNumber: string;
        subclassName: string;
    }>();

    const { classNumber, subclassName } = params;

    // const classes = useSelector((state: any) => state.students.classes);

    useEffect(() => {
        if (location.state?.student) {
            setCurrentStudent(location.state.student);
            setLoading(false);
            return;
        }
        setLoading(false);
    }, [classNumber, subclassName, location.state]);

    const getGradeColor = (grade: number): string => {
        if (grade === 5) return 'green';
        if (grade === 4) return 'blue';
        if (grade === 3) return 'orange';
        if (grade === 2) return 'red';
        return 'default';
    };

    if (loading) {
        return (
            <Layout>
                <Header />
                <Content style={{ padding: '50px', textAlign: 'center' }}>
                    <Spin size="large" />
                    <div>Loading...</div>
                </Content>
                <Footer />
            </Layout>
        );
    }

    if (!currentStudent) {
        return (
            <Layout>
                <Header />
                <Content style={{ padding: '50px' }}>
                    <div>Студент не найден</div>
                    <Button type="primary" onClick={() => navigate(-1)}>
                        Назад
                    </Button>
                </Content>
                <Footer />
            </Layout>
        );
    }

    const tableData =
        currentStudent.subjects?.map((subject, index) => ({
            key: index.toString(),
            name: subject.name,
            grade: subject.grade,
        })) || [];

    const columns = [
        {
            title: 'Предмет',
            dataIndex: 'name',
            key: 'name',
            width: '60%',
        },
        {
            title: 'Оценка',
            dataIndex: 'grade',
            key: 'grade',
            width: '40%',
            align: 'center',
            render: (grade: number) => (
                <Tag
                    color={getGradeColor(grade)}
                    style={{
                        fontSize: '16px',
                        padding: '4px 12px',
                        minWidth: '40px',
                        textAlign: 'center',
                    }}
                >
                    {grade}
                </Tag>
            ),
        },
    ];

    return (
        <Layout>
            <Header />
            <div className="student_card-main">
                <Content className="studentcard_content">
                    <Breadcrumb
                        items={
                            [
                                {
                                    title: 'Home',
                                    onClick: () => navigate('/main'),
                                },
                                classNumber && {
                                    title: `Класс ${classNumber}`,
                                    onClick: () =>
                                        navigate(`/class/${classNumber}`),
                                },
                                subclassName && {
                                    title: `Подкласс ${subclassName}`,
                                    onClick: () =>
                                        navigate(
                                            `/class/${classNumber}/${subclassName}`
                                        ),
                                },
                                { title: currentStudent.fullName },
                            ].filter(Boolean) as any[]
                        }
                    />
                    <div className="studentcard">
                        <h1>{currentStudent.fullName}</h1>
                        <h3>Предметы и оценки</h3>
                        {tableData.length === 0 ? (
                            <Alert
                                message="Нет данных о предметах"
                                description="Информация о предметах и оценках отсутствует."
                                type="info"
                                showIcon
                                style={{ marginBottom: '16px' }}
                            />
                        ) : (
                            <Table
                                columns={columns}
                                dataSource={tableData}
                                pagination={false}
                                size="middle"
                                bordered
                            />
                        )}

                        <div
                            style={{
                                marginTop: '20px',
                                display: 'flex',
                                gap: '10px',
                            }}
                        >
                            <Button onClick={() => navigate(-1)}>Назад</Button>
                            {classNumber && subclassName && (
                                <Button
                                    type="primary"
                                    onClick={() =>
                                        navigate(
                                            `/class/${classNumber}/${subclassName}`
                                        )
                                    }
                                >
                                    К списку студентов
                                </Button>
                            )}
                            <Button onClick={() => navigate('/main')}>
                                На главную
                            </Button>
                        </div>
                    </div>
                </Content>
            </div>
            <Footer />
        </Layout>
    );
}
