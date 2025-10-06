import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Menu from './pages/Menu.jsx';
import SalesForm from './pages/SalesForm.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/sales" element={<SalesForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
