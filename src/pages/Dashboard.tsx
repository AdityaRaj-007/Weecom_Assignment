import Sidebar from "./Sidebar";
import Header from "./Header";
import Main from "./Main";

const Dashboard = () => {
  return (
    <div className="min-h-screen min-w-screen flex">
      <aside className="bg-gray-700 w-60 border-r hidden md:flex flex-col">
        <Sidebar />
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="ml-4 mb-2 py-2 border-b-2 border-gray-700 items-center">
          <Header />
        </header>
        <div className="flex-1 items-center justify-between">
          <Main />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
