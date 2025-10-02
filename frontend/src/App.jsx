import { Routes, Route } from "react-router-dom";
import * as ROUTES from "./const/routes";
import Create from "./pages/Create";
import Read from "./pages/Read";
import Home from "./pages/Home";
import Edit from "./pages/Edit";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
function App() {
  return (
    <div>
      <Navbar />
      <div className="px-4 py-2">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.READ} element={<Read />} />
          <Route path={ROUTES.CREATE} element={<Create />} />
          <Route path={ROUTES.EDIT + "/:id"} element={<Edit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
