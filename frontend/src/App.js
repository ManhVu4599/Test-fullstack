import ParentForm from "./components/parentForm";
import StudentForm from "./components/studentForm";
import ClassList from "./components/classList";
import RegisterForm from "./components/registerForm";

function App() {
  return (
    <div>
      <h1>LMS Mini App</h1>
      <ParentForm />
      <StudentForm />
      <ClassList />
      <RegisterForm />
    </div>
  );
}

export default App;