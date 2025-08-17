
import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { CartProvider } from './context/CartContext';
import { NotificationProvider, useNotification } from './context/NotificationContext';
import Header from './components/Header';
import Cart from './components/Cart';
import AIChat from './components/AIChat';
import AdminPage from './pages/AdminPage';
import LoginModal from './components/auth/LoginModal';
import RegisterModal from './components/auth/RegisterModal';
import Storefront from './pages/Storefront';
import ContentPage from './pages/ContentPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AccountPage from './pages/AccountPage';
import AIStylistPage from './pages/AIStylistPage';
import NotificationContainer from './components/NotificationContainer';
import { Page, Order, Product, ViewState, AISearchResult } from './types';
import { getSearchResultsFromAI } from './services/geminiService';


function AppContent() {
  const { user } = useAuth();
  const { products } = useAdmin();
  const { addNotification } = useNotification();
  const [currentPage, setCurrentPage] = useState<'store' | 'admin'>('store');
  const [view, setView] = useState<ViewState>({ type: 'storefront', data: null });
  
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isRegisterOpen, setRegisterOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const navigate = (page: 'store' | 'admin') => {
    if (page === 'admin' && user?.type !== 'admin') {
      setLoginOpen(true);
    } else {
      setCurrentPage(page);
      if (page === 'store' && view.type === 'storefront') {
        setView({ type: 'storefront', data: null });
      }
    }
  };

  const handleSetView = (newView: ViewState) => {
    setView(newView);
    window.scrollTo(0, 0); 
  }

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
        handleSetView({ type: 'storefront', data: null });
        return;
    }
    setIsSearching(true);
    try {
        const results = await getSearchResultsFromAI(query, products);
        handleSetView({ type: 'searchResults', data: results });
    } catch (error) {
        console.error("Error en la búsqueda con IA:", error);
        addNotification("Hubo un error al realizar la búsqueda.", "error");
    } finally {
        setIsSearching(false);
    }
  };
  
  const renderStoreView = () => {
      switch(view.type) {
          case 'storefront':
              return <Storefront searchResults={null} setView={handleSetView} />;
          case 'searchResults':
              return <Storefront searchResults={view.data} setView={handleSetView} />;
          case 'page':
              return <ContentPage page={view.data} />;
          case 'product':
              return <ProductDetailPage product={view.data} setView={handleSetView} />;
          case 'account':
              return <AccountPage setView={handleSetView} />;
          case 'checkout':
              return <CheckoutPage setView={handleSetView} />;
          case 'confirmation':
              return <OrderConfirmationPage order={view.data} setView={handleSetView} />;
          case 'aiStylist':
              return <AIStylistPage setView={handleSetView} />;
      }
  }

  return (
    <>
      <Header 
        navigate={navigate} 
        currentPage={currentPage} 
        openLogin={() => setLoginOpen(true)}
        setView={handleSetView}
        onSearch={handleSearch}
        isSearching={isSearching}
      />
      
      <NotificationContainer />

      {currentPage === 'store' && renderStoreView()}
      {currentPage === 'admin' && user?.type === 'admin' && <AdminPage />}
      
      <Cart 
        setView={handleSetView} 
        openLogin={() => setLoginOpen(true)}
      />

      <AIChat setView={handleSetView}/>

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </>
  );
}


export default function App(): React.ReactNode {
  return (
    <AdminProvider>
      <NotificationProvider>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen bg-brand-light text-brand-dark flex flex-col">
              <AppContent />
            </div>
          </CartProvider>
        </AuthProvider>
      </NotificationProvider>
    </AdminProvider>
  );
}