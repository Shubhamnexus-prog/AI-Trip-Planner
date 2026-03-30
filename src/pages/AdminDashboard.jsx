import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid 
} from 'recharts';
import { TrendingUp, Users, Calendar, DollarSign, Activity } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 7000 },
  { month: 'May', revenue: 6500 },
  { month: 'Jun', revenue: 8000 },
];

const bookingsData = [
  { name: 'Goa', bookings: 120 },
  { name: 'Manali', bookings: 98 },
  { name: 'Kerala', bookings: 86 },
  { name: 'Jaipur', bookings: 74 },
  { name: 'Bali', bookings: 45 },
];

export default function AdminDashboard() {
  return (
    <div style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div className="animate-fade-in-up" style={{ marginBottom: '32px' }}>
        <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 800 }}>
          Admin <span className="gradient-text">Dashboard</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Travel Agency Analytics & Overview</p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <StatCard icon={<DollarSign size={24} />} title="Total Revenue" value="₹24.5 Lakhs" trend="+15%" iconBg="#22c55e" />
        <StatCard icon={<Calendar size={24} />} title="Active Trips" value="1,245" trend="+8%" iconBg="#3b82f6" />
        <StatCard icon={<Users size={24} />} title="Total Users" value="8,942" trend="+12%" iconBg="#8b5cf6" />
        <StatCard icon={<Activity size={24} />} title="AI Plans Generated" value="45,211" trend="+24%" iconBg="#f59e0b" />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {/* Revenue Chart */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 className="font-display" style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} color="var(--primary-400)" /> Revenue Timeline
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#1e1e3f', border: '1px solid #4f46e5', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Destinations */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 className="font-display" style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart size={18} color="var(--accent-400)" /> Top Destinations
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingsData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#888" />
                <YAxis dataKey="name" type="category" stroke="#888" width={60} />
                <Tooltip cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} contentStyle={{ backgroundColor: '#1e1e3f', border: '1px solid #f59e0b', borderRadius: '8px' }} />
                <Bar dataKey="bookings" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, trend, iconBg }) {
  return (
    <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{
        width: '56px', height: '56px', borderRadius: '14px',
        background: `${iconBg}20`, color: iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {icon}
      </div>
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>{title}</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800 }}>{value}</h3>
          <span style={{ color: 'var(--success-400)', fontSize: '0.85rem', fontWeight: 600 }}>{trend}</span>
        </div>
      </div>
    </div>
  );
}
