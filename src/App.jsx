import { CartProvider } from './context/CartContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Story from './components/Story.jsx';
import Popular from './components/Popular.jsx';
import MenuSection from './components/MenuSection.jsx';
import Reviews from './components/Reviews.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import FloatingCart from './components/FloatingCart.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  return (
    <CartProvider>
      <a className="skip-link" href="#menu">
        Skip to the menu
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <Popular />
        <MenuSection />
        <Reviews />
        <Visit />
      </main>

      <Footer />
      <FloatingCart />
      <CartDrawer />
      <Toast />
    </CartProvider>
  );
}
