import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Landing from "./landing/Landing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/landing" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
