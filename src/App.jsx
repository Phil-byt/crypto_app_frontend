import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Individuals from './pages/Individuals';
import Businesses from './pages/Businesses';
import Developers from './pages/Developers';
import Institutions from './pages/Institutions';
import Learn from './pages/Learn';
import Profile from './pages/Profile';
import WarningBanner from './components/common/WarningBanner';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WarningBanner />
      <Navbar />
      <main className="flex-grow pt-[68px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/individuals" element={<Individuals />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/institutions" element={<Institutions />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}