import { Routes,Route } from "react-router";
import SurpriseBox from "./components/SurpriseBox";
import CreateGift from "./components/CreateGift";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SurpriseBox />}></Route>
      <Route path="/create" element={<CreateGift />} />
    </Routes>
  );
}

export default App;
