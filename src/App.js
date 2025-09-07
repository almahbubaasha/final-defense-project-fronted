import "./App.css";
import Home from "./components/Home/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFound from "./pages/NotFound/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ProSidebarProvider } from "react-pro-sidebar";
import { Provider } from "react-redux";
import store from "./redux/store";
import AdminDashboard from "./admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import UserRoute from "./components/UserRoute";
import LogIn from "./pages/LogIn";
import Register from "./pages/Register";
import Layout from "./admin/global/Layout";
import UserDashboard from "./user/UserDashboard";

import { useState } from "react";

import AdminLogin from "./pages/AdminLogin";

import ShowUsers from "./pages/ShowUsers";

import Header from "./components/Shared/Header/Header";

import PrivateRoute from "./PrivateRoute";
import { AuthProvider } from "./AuthContext";

import CreateTask from "./admin/CreateTask";
import TeacherTasks from "./admin/TeacherTasks";
import TeacherRegister from "./pages/TeacherRegister";
import StudentsList from "./admin/StudentsList";
//HOC
const AdminDashboardHOC = Layout(AdminDashboard);

const CreateTaskHOC = Layout(CreateTask);
const TeacherTasksHOC = Layout(TeacherTasks);
const StudentsListHOC = Layout(StudentsList);

const UserDashboardHOC = Layout(UserDashboard);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  return (
    <>
      <ToastContainer />
      <Provider store={store}>
        <BrowserRouter>
          <AuthProvider>
            <ProSidebarProvider>
              {/* <ScrollButton /> */}
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Header />

                      <Home />
                    </>
                  }
                ></Route>
                <Route
                  path="/home"
                  element={
                    <>
                      <Header />
                      <Home />
                    </>
                  }
                ></Route>

                <Route path="/admin-login" element={<AdminLogin />}></Route>
                <Route path="/show-users" element={<ShowUsers />}></Route>
                <Route
                  path="/login"
                  element={
                    <LogIn
                      element={
                        <LogIn setIsAuthenticated={setIsAuthenticated} />
                      }
                    />
                  }
                />
                <Route path="/register" element={<Register />} />
                <Route path="/teacher-register" element={<TeacherRegister />} />

                <Route
                  path="/cart"
                  element={
                    <PrivateRoute>
                      <Header />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/admin/dashboard"
                  element={
                    <AdminRoute>
                      <AdminDashboardHOC />
                    </AdminRoute>
                  }
                />

                {/* student teacher */}
                <Route
                  path="/teacher/task/create"
                  element={
                    <AdminRoute>
                      <CreateTaskHOC />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/teacher/tasks"
                  element={
                    <AdminRoute>
                      <TeacherTasksHOC />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/teacher/students-list"
                  element={
                    <AdminRoute>
                      <StudentsListHOC />
                    </AdminRoute>
                  }
                />

                <Route
                  path="/user/dashboard"
                  element={
                    <UserRoute>
                      <UserDashboardHOC />
                    </UserRoute>
                  }
                />
                <Route path="*" element={<NotFound />}></Route>
              </Routes>
            </ProSidebarProvider>
          </AuthProvider>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
