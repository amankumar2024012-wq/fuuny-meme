import './App.css';
import { Route, Routes } from "react-router-dom";
import Home from './componuntes/page/home';
import "bootstrap/dist/css/bootstrap.min.css";
import Editpage from './componuntes/page/edit';
function App() {
  return (
    <div className="APP">
      <h2>Meme page</h2>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/edit" element={<Editpage />} />

      </Routes>
    </div>

  );
}

export default App;