import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Catalog from './components/Catalog';
import Gallery from './components/Gallery';
import BudgetForm from './components/BudgetForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Catalog />
      <Gallery />
      <Testimonials />
      <BudgetForm />
      <Footer />
    </div>
  );
}

export default App;