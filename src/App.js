import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import './App.css';

// Composants
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RestaurantPage from './pages/RestaurantPage';
import CartPage from './pages/CartPage';
import ErrorBoundary from './components/ErrorBoundary';
import ApiStatus from './components/ApiStatus';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <ErrorBoundary>
            <ApiStatus />
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/restaurant/:id" element={<RestaurantPage />} />
                <Route path="/cart" element={<CartPage />} />
              </Routes>
            </main>
          </ErrorBoundary>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
