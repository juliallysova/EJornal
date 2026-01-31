import '../ClassPage/ClassPage.css';
import { useNavigate, useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { Breadcrumb, Button, Layout, theme } from 'antd';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';


export default function ClassPage() {
    const {Content } = Layout;

    const {token: { colorBgContainer, borderRadiusLG }} = theme.useToken();

    const { classNumber } = useParams<{ classNumber: string }>();

    const classes = useSelector((state: any) => state.students.classes);

    const currentClass = classes.find(
        (el: any) => el.classNumber === classNumber
    );

    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/main');
    };

    const hangleTargetClass = (subclassName: string) => {
        navigate(`/class/${classNumber}/${subclassName}`);
    };

    console.log('class', classes);
    return (
        <Layout>
          <Header/>
            <Content className='classpage_content'>
                <Breadcrumb className='classpage_breadcrumb'
                    items={[
                        { title: `Home`, onClick: () => navigate(`/main`) },
                        { title: `Класс ${classNumber}`, onClick: () => navigate(`/class/${classNumber}`) },
                    ]}
                />
                <div className="class-page"             
                style={{
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
            }}>
                    <h1>Класс {currentClass.classNumber}</h1>
                    <p>Выберите класс</p>
                    <div className="subclass-buttons">
                        {currentClass.subclasses.map((sub: any) => (
                            <Button
                                key={sub.name}
                                type="default"
                                style={{ margin: '8px' }}
                                onClick={() => hangleTargetClass(sub.name)}
                            >
                                {sub.name}
                            </Button>
                        ))}
                    </div>
                    <button onClick={handleBack}>Назад</button>
                </div>
            </Content>
          <Footer/>
        </Layout>
    );
}
