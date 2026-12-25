import Sidebar from "./components/sidebar";
import "./pages/Home.jsx";
import Home from "./pages/Home.jsx";

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <Home />
    </div>
  )
}

export default App
