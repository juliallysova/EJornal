import { BrowserRouter, Routes, Route } from "react-router";
import LoginForm from "../src/components/LoginForm/LoginForm";
import MainPage from "./pages/MainPage/MainPage";
import ClassPage from "./pages/ClassPage/ClassPage";
import TargetClass from "./pages/TargetClass/TargetClass";
import StudentCard from "./pages/StudentCard/StudentCard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/main" element = {<MainPage/>}/>
        <Route path="/class/:classNumber" element={<ClassPage />} />
        <Route path="/class/:classNumber/:subclassName" element={<TargetClass/>}/>
        <Route path="/class/:classNumber/:subclassName/:studentId" element={<StudentCard />} />
      </Routes>
    </BrowserRouter>
  );
}