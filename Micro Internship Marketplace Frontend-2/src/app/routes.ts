import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { StudentDashboard } from "./components/StudentDashboard";
import { CompanyDashboard } from "./components/CompanyDashboard";
import { Marketplace } from "./components/Marketplace";
import { TaskDetails } from "./components/TaskDetails";
import { SignIn } from "./components/SignIn";
import { SignUp } from "./components/SignUp";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "signin", Component: SignIn },
      { path: "signup", Component: SignUp },
      { path: "student", Component: StudentDashboard },
      { path: "company", Component: CompanyDashboard },
      { path: "marketplace", Component: Marketplace },
      { path: "task/:id", Component: TaskDetails },
      { path: "*", Component: NotFound },
    ],
  },
]);