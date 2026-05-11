import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen flex flex-col bg-white">

        <Header />

        <main className="flex-1">
          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

          </Routes>
        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;