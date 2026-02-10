import Scheduler from "./components/Scheduler";
import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <div className="app">
      <div className="main">
        <Sidebar />
        <Scheduler />
      </div>
    </div>
  );
}
