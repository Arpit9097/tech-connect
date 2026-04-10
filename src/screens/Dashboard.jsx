import React from 'react';
import { useBilling } from '../context/BillingContext';
import { DollarSign, Receipt, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { history } = useBilling();
  
  const totalSales = history.reduce((sum, h) => sum + h.totalAmount, 0);

  return (
    <div className="animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Overview</h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's your store's performance today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
        <StatCard title="Turnover" value={`$${totalSales.toFixed(2)}`} icon={<DollarSign size={24} color="var(--primary)" />} />
        <StatCard title="Sales Count" value={history.length} icon={<Receipt size={24} color="var(--primary)" />} />
      </div>

      {/* Simple Pure CSS Bar Chart simulation */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Daily Trend</h2>
          <TrendingUp color="var(--secondary)" size={20} />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '150px' }}>
          {/* Static previous days + today dynamic */}
          <ChartBar height="30%" label="Mon" />
          <ChartBar height="50%" label="Tue" />
          <ChartBar height="40%" label="Wed" />
          <ChartBar height="70%" label="Thu" />
          {/* Today dynamically scales up based on history length just for effect */}
          <ChartBar height={`${Math.min(20 + totalSales * 2, 100)}%`} label="Today" active={true} />
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Transactions</h2>
        {history.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No transactions yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[...history].reverse().slice(0, 5).map((bill) => (
              <div key={bill.id} className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{bill.items.length} Items</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {bill.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: 'var(--secondary)' }}>
                  +${bill.totalAmount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>{title}</span>
      <div style={{ padding: '6px', backgroundColor: 'var(--primary)', opacity: 0.8, borderRadius: '50%', color: 'white' }}>
        {icon}
      </div>
    </div>
    <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</div>
  </div>
);

const ChartBar = ({ height, label, active }) => (
  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '8px' }}>
    <div style={{ 
      width: '100%', 
      maxWidth: '30px', 
      height, 
      backgroundColor: active ? 'var(--primary)' : 'var(--border-color)', 
      borderRadius: '4px 4px 0 0',
      transition: 'var(--transition)'
    }}></div>
    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: active ? 600 : 400 }}>{label}</span>
  </div>
);

export default Dashboard;
