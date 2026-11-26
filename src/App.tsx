import React, { useState, useEffect } from 'react';
import { UserPersona, ProjectModel, CartItem, MaterialItem } from './types';
import { mockPersonas, mockProjects, mockMaterials } from './data/mockData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import MaterialsSection from './components/MaterialsSection';
import StudioSection from './components/StudioSection';
import ProjectDetailModal from './components/ProjectDetailModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(typeof window !== 'undefined' ? (window.location.hash || '#/') : '#/');
  const [activePersona, setActivePersona] = useState<UserPersona>(mockPersonas[0]);
  const [projects, setProjects] = useState<ProjectModel[]>(mockProjects);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  
  // Filtering states with normalized search & debouncing
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  
  // Toast & interactive states
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectModel | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const addToCart = (material: MaterialItem) => {
    setCart(prev => {
      const exists = prev.find(item => item.material.id === material.id);
      if (exists) {
        return prev.map(item => item.material.id === material.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { material, quantity: 1 }];
    });
    showToast(`متریال «${material.name}» به سبد خرید اضافه شد.`);
  };

  const removeFromCart = (materialId: string) => {
    setCart(prev => prev.filter(item => item.material.id !== materialId));
  };

  const updateQuantity = (materialId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.material.id === materialId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = cart.reduce((acc, item) => acc + (item.material.pricePerUnit * item.quantity), 0);

  return (
    <div className="min-h-dvh flex flex-col font-sans bg-[#E6D5C3] text-[#2C221E] antialiased selection:bg-[#8C6D53] selection:text-white" dir="rtl">
      {/* Toast Notification */}
      {successToast && (
        <div aria-live="polite" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#2C221E] text-[#E6D5C3] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-[#8C6D53]/40 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-medium text-sm">{successToast}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar 
        activePersona={activePersona}
        personas={mockPersonas}
        onSelectPersona={setActivePersona}
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentHash === '#/studio' ? (
          <StudioSection showToast={showToast} />
        ) : currentHash === '#/materials' ? (
          <MaterialsSection 
            materials={mockMaterials}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            debouncedSearch={debouncedSearch}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            onAddToCart={addToCart}
          />
        ) : currentHash === '#/projects' ? (
          <ProjectsSection 
            projects={projects}
            onSelectProject={setSelectedProject}
          />
        ) : (
          <>
            <HeroSection onSelectProject={setSelectedProject} projects={projects} />
            <ProjectsSection projects={projects} onSelectProject={setSelectedProject} />
            <MaterialsSection 
              materials={mockMaterials}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              debouncedSearch={debouncedSearch}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
              onAddToCart={addToCart}
            />
            <StudioSection showToast={showToast} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      {selectedProject && (
        <ProjectDetailModal 
          project={selectedProject} 
          materials={mockMaterials}
          onClose={() => setSelectedProject(null)} 
          showToast={showToast}
        />
      )}

      {isCartOpen && (
        <CartDrawer 
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateQuantity}
          totalPrice={cartTotalPrice}
          showToast={showToast}
        />
      )}
    </div>
  );
}
