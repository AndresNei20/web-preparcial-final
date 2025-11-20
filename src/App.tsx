import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './redux/store';
import { toggleUserType } from './redux/slices/authSlice';
import Home from './pages/Home';
import { CreateCharacter } from './pages/CreateCharacter';
import { EditCharacter } from './pages/EditCharacter';

function App() {

  const dispatch = useDispatch();
  const userType = useSelector((state: RootState) => state.auth.userType)

  const handleChangeUserType = () => {
    dispatch(toggleUserType())
  }

  return (
    <>
    <div>
      <button onClick={handleChangeUserType}>Cambiar a {userType == 'admin' ? 'user' : 'admin'}</button>
      <span>Usuario actual: {userType}</span>
    </div>
    <Router>
      <Link to="/">GO TO Home</Link>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/create" element={<CreateCharacter />} />
        <Route path="/edit/:id" element={<EditCharacter />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
