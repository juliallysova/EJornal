import "../MainPage/MainPage.css";
import React, { useEffect } from "react";
import { Breadcrumb, Button, Layout, theme} from "antd";
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { useNavigate } from "react-router";
import { useSelector,useDispatch } from "react-redux";
import { setStudents } from "../../store/studentsSlice";

const { Content} = Layout; 

const MainPage: React.FC = () => {
    const navigate = useNavigate();
    
    const dispatch = useDispatch();
    const classes = useSelector<any>((state)=> state.students.classes)

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken()

    const getStudents = async () => {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:3000/students", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        dispatch(setStudents(data.classes))
        console.log(data);
    };

    useEffect(()=>{
        if (classes.length === 0) {
            getStudents()
        } 
    },[])

return (
    <Layout>
        <Header/>
        <Content style={{ padding: "0 48px" }}>
            <Breadcrumb
                style={{ margin: "16px 0" }}
                items={[{ title: "Home" }]}
            />
        <div className="mainpage_content"
            style={{
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            }}
        >
            <h1>Main Page</h1>
            <p>Выбирете класс</p>
            <div className="main_classes">
            {classes.length === 0 && <p>Нет данных</p>}
            {classes.map((cls:any) => (
            <Button
                key={cls.classNumber}
                type="default"
                style={{ margin: "8px" }}
                onClick={() => navigate(`/class/${cls.classNumber}`)}
            >
                Класс {cls.classNumber}
            </Button>))}
            </div>
        </div>
        </Content>
        <Footer/>
    </Layout>
);
};

export default MainPage;
