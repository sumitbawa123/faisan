import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auth from './pages/Auth';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import ProductDetail from './pages/ProductDetail'; // ✅ import
import { CartProvider } from './store/cart-context';

import TrackPage from './components/TrackPage';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Forgot from './pages/auth/Forgot';

export default function App(){
  return (
    
    <CartProvider>
      <Router>
        <Header />
        
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/auth" component={Auth} />
            <Route path="/cart" component={CartPage} />
            <Route path="/checkout" component={Checkout} />
            <Route path="/product/:id" component={ProductDetail} /> {/* ✅ detail route */},
            {/* <Redirect to="/" /> */}
        
            <Route path="/login" component={Login} />
            <Route path="/signup" component={Signup} />
            <Route path="/forgot" component={Forgot} />
          </Switch>
        
        <Footer />
      </Router>
    </CartProvider>
  )
}
