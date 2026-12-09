import { ToastContainer } from "react-toastify";
import Navigation from "./layout/Navigation";
import { AppRoutes } from "./routes/AppRoutes";

const App = () => (
  <div className="min-h-screen bg-zinc-900">
    <Navigation />
    <AppRoutes />
    <ToastContainer />
  </div>
);

export default App;
