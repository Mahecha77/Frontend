import Login from "./components/Login";
import Register from "./components/Registrer";

function App() {
  return (
    <div className="grid grid-cols-2 gap-8 p-8">
      <Login />
      <Register />
    </div>
  );
}

export default App;
