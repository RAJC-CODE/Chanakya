import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("syllabus", "routes/syllabus.tsx"),
  route("exams", "routes/exams.tsx"),
  route("progress", "routes/progress.tsx"),
  route("calendar", "routes/calendar.tsx"),
  route("login", "routes/login.tsx"),
  route("signup", "routes/signup.tsx"),
] satisfies RouteConfig;
