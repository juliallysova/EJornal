import "../LoginForm/LoginForm.css";
import {  z } from "zod";
import { useFormik } from "formik";
import { useNavigate } from "react-router";

const schema = z.object({
  login: z.string().min(2, "Минимум два символа"),
  password: z.string().min(1, { message: "Введите пароль" }),
});

function LoginForm() {
    const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      login: "",
      password: "",
    },
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};

      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (
          key !== undefined &&
          (typeof key === "string" || typeof key === "number")
        ) {
          errors[String(key)] = issue.message;
        }
      });
      return errors;
    },
    onSubmit: () => {},
});

    const handleLogin = async () => {
    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: "admin", password: "admin" }),
    });
    const data = await res.json();
    if (data.token) {
        localStorage.setItem('token', data.token)
        navigate("/main");
    } else {
        console.log('токена нет')
    }
};

  // Получение студентов
    const getStudents = async () => {
    const token = await handleLogin();
    const res = await fetch("http://localhost:3000/students", {
        headers: { Authorization: `Bearer ${token}` },
    });
    const students = await res.json();
    console.log(students);
};

return (
    <div className="page_container">
      <form onSubmit={formik.handleSubmit}>
        <div>
          <label>Login:</label>
          <br />
          <input
            type="text"
            name="login"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.login}
          />
          {formik.touched.login && formik.errors.login && (
            <div style={{ color: "red" }}>{formik.errors.login}</div>
          )}
        </div>

        <div style={{ marginTop: "1rem" }}>
          <label>Password:</label>
          <br />
          <input
            type="password"
            name="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.touched.password && formik.errors.password && (
            <div style={{ color: "red" }}>{formik.errors.password}</div>
          )}
        </div>
        <div className="main_buttons" style={{ marginTop: "1rem" }}>
          <button type="button" onClick={handleLogin}>
            Войти
          </button>
          <button type="button" onClick={getStudents}>
            Получить студентов
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
