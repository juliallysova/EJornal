import { Button, Layout, Menu } from 'antd';
import { useNavigate } from 'react-router';
import mortaboard from '../../assets/mortaboard.svg';
import '../Header/Header.css';

export default function HeaderComponent() {
    const { Header } = Layout;
    const navigate = useNavigate();

    const handleLogOut = () => {
        navigate('/');
    };

    return (
        <>
            <Header className="header_main">
                <div className="header_main-logo">
                    <img src={mortaboard} alt="logo" />
                </div>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    defaultSelectedKeys={['2']}
                    style={{ flex: 1, minWidth: 0 }}
                />
                <Button type="primary" onClick={handleLogOut}>
                    Выйти
                </Button>
            </Header>
        </>
    );
}
