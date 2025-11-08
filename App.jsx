import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";


function App() {
  return (
    <div>
   

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
    
      </Routes>
    </div>
  );
}

export default App;
