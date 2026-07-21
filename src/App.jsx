import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TourDetails from "./pages/TourDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/tour/:slug"
        element={<TourDetails />}
      />
    </Routes>
  );
}

export default App;