import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      
      {/* Main Content Area */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <nav className="glass-card" style={{ 
        display: 'flex', 
        justifyContent: 'space-around', 
        padding: '0.75rem 0',
        borderRadius: '1rem 1rem 0 0',
        borderBottom: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}>
        <NavItem to="/dashboard" icon={<LayoutDashboard size={24} />} label="Stats" />
        <NavItem to="/pos" icon={<ShoppingCart size={24} />} label="POS" />
        <NavItem to="/products" icon={<Package size={24} />} label="Products" />
        <NavItem to="/profile" icon={<User size={24} />} label="Profile" />
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => {
  return (
    <NavLink 
      to={to}
      style={({ isActive }) => ({
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        gap: '4px',
        textDecoration: 'none',
        color: isActive ? 'var(--primary)' : 'var(--text-muted)',
        transition: 'var(--transition)'
      })}
    >
      {icon}
      <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{label}</span>
    </NavLink>
  );
};

export default Layout;
