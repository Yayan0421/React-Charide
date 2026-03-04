
import React, { useState } from 'react';
import '../styles/admin-dashboard.css';
import logo from '../assets/logo.png';

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'users', label: 'Users', icon: '👥' },
  { id: 'drivers', label: 'Drivers', icon: '🚗' },
  { id: 'rides', label: 'Rides', icon: '📍' },
  { id: 'analytics', label: 'Analytics', icon: '📈' },
  { id: 'support', label: 'Support', icon: '💬' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');

  // Sample data for demonstration
  const stats = [
    { icon: '👥', label: 'Total Users', value: '1,234', change: '+12% this month' },
    { icon: '🚗', label: 'Active Drivers', value: '342', change: '+8% this month' },
    { icon: '📍', label: "Today's Rides", value: '567', change: '+23% this week' },
    { icon: '💰', label: 'Revenue Today', value: '₱45,230', change: '+5% vs yesterday' },
  ];

  return (
    <div className="admin-dashboard" style={{ minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      <aside className="sidebar">
        <div className="sidebar-top">
          <img src={logo} alt="ChaRide Logo" className="sidebar-logo" />
          <p className="admin-badge">Admin Panel</p>
        </div>
        <nav className="sidebar-nav">
          {SECTIONS.map(section => (
            <button
              key={section.id}
              className={`sidebar-item${activeSection === section.id ? ' active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="sidebar-icon">{section.icon}</span>
              <span className="sidebar-text">{section.label}</span>
            </button>
          ))}
        </nav>
        <button className="sidebar-item messages-item" title="Messages">
          <span className="sidebar-icon">💬</span>
          <span className="sidebar-text">Messages <span className="msg-badge">0</span></span>
        </button>
        <div className="messages-dropdown" aria-hidden="true">
          <div className="messages-header">
            <strong>Messages</strong>
            <button className="btn-secondary">Mark all read</button>
          </div>
          <div className="messages-list">
            {/* messages injected by JS in original, can be added here */}
          </div>
          <div className="messages-footer">
            <a href="#" className="btn-secondary">View all messages</a>
          </div>
        </div>
        <button className="logout-btn sidebar-logout">Logout</button>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <h1>ChaRide Admin Dashboard</h1>
          <div className="header-controls">
            <input type="text" className="search-box" placeholder="Search..." />
            <button className="profile-btn" title="Profile">👤</button>
          </div>
        </header>
        {/* Overview Section */}
        {activeSection === 'overview' && (
          <section className="section active">
            <h2>Dashboard Overview</h2>
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <div className="stat-card" key={i}>
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <p className="stat-label">{stat.label}</p>
                    <p className="stat-value">{stat.value}</p>
                    <p className="stat-change positive">{stat.change}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="section-grid">
              <div className="card">
                <h3>Recent Rides</h3>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Ride ID</th>
                      <th>Passenger</th>
                      <th>Driver</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td data-label="Ride ID">#RD001</td>
                      <td data-label="Passenger">John Doe</td>
                      <td data-label="Driver">Maria Santos</td>
                      <td data-label="Status"><span className="badge completed">Completed</span></td>
                      <td data-label="Amount">₱250</td>
                    </tr>
                    <tr>
                      <td data-label="Ride ID">#RD002</td>
                      <td data-label="Passenger">Jane Smith</td>
                      <td data-label="Driver">Juan Cruz</td>
                      <td data-label="Status"><span className="badge active">Active</span></td>
                      <td data-label="Amount">₱180</td>
                    </tr>
                    <tr>
                      <td data-label="Ride ID">#RD003</td>
                      <td data-label="Passenger">Mike Johnson</td>
                      <td data-label="Driver">Anna Garcia</td>
                      <td data-label="Status"><span className="badge completed">Completed</span></td>
                      <td data-label="Amount">₱320</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card">
                <h3>System Status</h3>
                <div className="status-list">
                  <div className="status-item">
                    <span className="status-name">Server Status</span>
                    <span className="status-indicator online"></span>
                  </div>
                  <div className="status-item">
                    <span className="status-name">Database</span>
                    <span className="status-indicator online"></span>
                  </div>
                  <div className="status-item">
                    <span className="status-name">API Gateway</span>
                    <span className="status-indicator online"></span>
                  </div>
                  <div className="status-item">
                    <span className="status-name">Payment System</span>
                    <span className="status-indicator online"></span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
        {/* Users Section */}
        {activeSection === 'users' && (
          <section className="section active">
            <div className="section-header">
              <h2>Approve Users</h2>
              <div className="filter-group">
                <select className="filter-select">
                  <option value="all">All Status</option>
                  <option value="pending">Pending Approval</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
            <div className="card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Signup Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="User ID">#U001</td>
                    <td data-label="Name">John Doe</td>
                    <td data-label="Email">john@example.com</td>
                    <td data-label="Phone">+63 912 345 6789</td>
                    <td data-label="Signup Date">2026-02-03</td>
                    <td data-label="Status"><span className="badge pending">Pending</span></td>
                    <td data-label="Actions">
                      <button className="action-btn approve-btn">Approve</button>
                      <button className="action-btn reject-btn">Reject</button>
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="User ID">#U002</td>
                    <td data-label="Name">Jane Smith</td>
                    <td data-label="Email">jane@example.com</td>
                    <td data-label="Phone">+63 923 456 7890</td>
                    <td data-label="Signup Date">2026-02-04</td>
                    <td data-label="Status"><span className="badge pending">Pending</span></td>
                    <td data-label="Actions">
                      <button className="action-btn approve-btn">Approve</button>
                      <button className="action-btn reject-btn">Reject</button>
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="User ID">#U003</td>
                    <td data-label="Name">Mike Johnson</td>
                    <td data-label="Email">mike@example.com</td>
                    <td data-label="Phone">+63 934 567 8901</td>
                    <td data-label="Signup Date">2026-02-01</td>
                    <td data-label="Status"><span className="badge approved">Approved</span></td>
                    <td data-label="Actions">
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="User ID">#U004</td>
                    <td data-label="Name">Sarah Williams</td>
                    <td data-label="Email">sarah@example.com</td>
                    <td data-label="Phone">+63 945 678 9012</td>
                    <td data-label="Signup Date">2026-01-28</td>
                    <td data-label="Status"><span className="badge approved">Approved</span></td>
                    <td data-label="Actions">
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
        {/* Drivers Section */}
        {activeSection === 'drivers' && (
          <section className="section active">
            <div className="section-header">
              <h2>Approve Drivers</h2>
              <div className="filter-group">
                <select className="filter-select">
                  <option value="all">All Status</option>
                  <option value="pending">Pending Approval</option>
                  <option value="approved">Approved</option>
                  <option value="verified">Verified</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
            <div className="card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Driver ID</th>
                    <th>Name</th>
                    <th>Vehicle</th>
                    <th>Rides Completed</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Driver ID">#D001</td>
                    <td data-label="Name">Ramon Diaz</td>
                    <td data-label="Vehicle">Tricycle (PUJ 555)</td>
                    <td data-label="Rides Completed">0</td>
                    <td data-label="Rating">—</td>
                    <td data-label="Status"><span className="badge pending">Pending</span></td>
                    <td data-label="Actions">
                      <button className="action-btn approve-btn">Approve</button>
                      <button className="action-btn reject-btn">Reject</button>
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="Driver ID">#D002</td>
                    <td data-label="Name">Lucia Perez</td>
                    <td data-label="Vehicle">Motorcycle (YD 888)</td>
                    <td data-label="Rides Completed">0</td>
                    <td data-label="Rating">—</td>
                    <td data-label="Status"><span className="badge pending">Pending</span></td>
                    <td data-label="Actions">
                      <button className="action-btn approve-btn">Approve</button>
                      <button className="action-btn reject-btn">Reject</button>
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="Driver ID">#D003</td>
                    <td data-label="Name">Maria Santos</td>
                    <td data-label="Vehicle">Tricycle (PUJ 123)</td>
                    <td data-label="Rides Completed">456</td>
                    <td data-label="Rating">⭐ 4.8/5.0</td>
                    <td data-label="Status"><span className="badge approved">Approved</span></td>
                    <td data-label="Actions">
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                  <tr>
                    <td data-label="Driver ID">#D004</td>
                    <td data-label="Name">Juan Cruz</td>
                    <td data-label="Vehicle">Motorcycle (YD 456)</td>
                    <td data-label="Rides Completed">389</td>
                    <td data-label="Rating">⭐ 4.6/5.0</td>
                    <td data-label="Status"><span className="badge approved">Approved</span></td>
                    <td data-label="Actions">
                      <button className="action-btn">Activity</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
        {/* Rides Section */}
        {activeSection === 'rides' && (
          <section className="section active">
            <div className="section-header">
              <h2>All Rides</h2>
              <div className="filter-group">
                <select className="filter-select">
                  <option>All Status</option>
                  <option>Completed</option>
                  <option>Active</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
            <div className="card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Ride ID</th>
                    <th>Passenger</th>
                    <th>Driver</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Ride ID">#RD001</td>
                    <td data-label="Passenger">John Doe</td>
                    <td data-label="Driver">Maria Santos</td>
                    <td data-label="From">Downtown</td>
                    <td data-label="To">Airport</td>
                    <td data-label="Date">2026-02-05</td>
                    <td data-label="Amount">₱250</td>
                    <td data-label="Status"><span className="badge completed">Completed</span></td>
                  </tr>
                  <tr>
                    <td data-label="Ride ID">#RD002</td>
                    <td data-label="Passenger">Jane Smith</td>
                    <td data-label="Driver">Juan Cruz</td>
                    <td data-label="From">Mall</td>
                    <td data-label="To">Hospital</td>
                    <td data-label="Date">2026-02-05</td>
                    <td data-label="Amount">₱180</td>
                    <td data-label="Status"><span className="badge active">Active</span></td>
                  </tr>
                  <tr>
                    <td data-label="Ride ID">#RD003</td>
                    <td data-label="Passenger">Mike Johnson</td>
                    <td data-label="Driver">Anna Garcia</td>
                    <td data-label="From">Station</td>
                    <td data-label="To">Beach</td>
                    <td data-label="Date">2026-02-05</td>
                    <td data-label="Amount">₱320</td>
                    <td data-label="Status"><span className="badge completed">Completed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <section className="section active">
            <h2>Analytics & Reports</h2>
            <div className="section-grid">
              <div className="card">
                <h3>Revenue by Month</h3>
                <div className="chart-placeholder">
                  <p>📊 Chart: Monthly revenue trend</p>
                  <p style={{ fontSize: 12, color: '#999' }}>Jan: ₱125K | Feb: ₱145K | Mar: ₱156K</p>
                </div>
              </div>
              <div className="card">
                <h3>Rides by Vehicle Type</h3>
                <div className="chart-placeholder">
                  <p>📊 Chart: Rides by type</p>
                  <p style={{ fontSize: 12, color: '#999' }}>Tricycle: 65% | Motorcycle: 35%</p>
                </div>
              </div>
              <div className="card">
                <h3>Top Drivers</h3>
                <div className="top-list">
                  <div className="top-item">
                    <span className="rank">1</span>
                    <span className="name">Maria Santos</span>
                    <span className="value">456 rides</span>
                  </div>
                  <div className="top-item">
                    <span className="rank">2</span>
                    <span className="name">Anna Garcia</span>
                    <span className="value">512 rides</span>
                  </div>
                  <div className="top-item">
                    <span className="rank">3</span>
                    <span className="name">Juan Cruz</span>
                    <span className="value">389 rides</span>
                  </div>
                </div>
              </div>
              <div className="card">
                <h3>User Growth</h3>
                <div className="chart-placeholder">
                  <p>📊 Chart: User growth trend</p>
                  <p style={{ fontSize: 12, color: '#999' }}>+12% this month</p>
                </div>
              </div>
            </div>
          </section>
        )}
        {/* Support Section */}
        {activeSection === 'support' && (
          <section className="section active">
            <h2>Support Tickets</h2>
            <div className="card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>User</th>
                    <th>Subject</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Ticket ID">#TK001</td>
                    <td data-label="User">John Doe</td>
                    <td data-label="Subject">Payment issue</td>
                    <td data-label="Priority"><span className="badge high">High</span></td>
                    <td data-label="Status"><span className="badge active">Open</span></td>
                    <td data-label="Created">2026-02-04</td>
                    <td data-label="Actions"><button className="action-btn">Respond</button></td>
                  </tr>
                  <tr>
                    <td data-label="Ticket ID">#TK002</td>
                    <td data-label="User">Jane Smith</td>
                    <td data-label="Subject">App crash</td>
                    <td data-label="Priority"><span className="badge medium">Medium</span></td>
                    <td data-label="Status"><span className="badge active">Open</span></td>
                    <td data-label="Created">2026-02-05</td>
                    <td data-label="Actions"><button className="action-btn">Respond</button></td>
                  </tr>
                  <tr>
                    <td data-label="Ticket ID">#TK003</td>
                    <td data-label="User">Mike Johnson</td>
                    <td data-label="Subject">Feature request</td>
                    <td data-label="Priority"><span className="badge low">Low</span></td>
                    <td data-label="Status"><span className="badge completed">Resolved</span></td>
                    <td data-label="Created">2026-02-03</td>
                    <td data-label="Actions"><button className="action-btn">View</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
        {/* Settings Section */}
        {activeSection === 'settings' && (
          <section className="section active">
            <h2>Settings</h2>
            <div className="section-grid">
              <div className="card settings-card">
                <h3>General Settings</h3>
                <div className="setting-item">
                  <label>Commission Rate (%)</label>
                  <input type="number" value="15" min="0" max="100" />
                </div>
                <div className="setting-item">
                  <label>Min Fare (₱)</label>
                  <input type="number" value="50" min="0" />
                </div>
                <div className="setting-item">
                  <label>Max Fare (₱)</label>
                  <input type="number" value="500" min="0" />
                </div>
                <button className="btn-primary">Save Changes</button>
              </div>
              <div className="card settings-card">
                <h3>Notification Settings</h3>
                <div className="toggle-item">
                  <span>Email Notifications</span>
                  <input type="checkbox" defaultChecked />
                </div>
                <div className="toggle-item">
                  <span>SMS Alerts</span>
                  <input type="checkbox" />
                </div>
                <div className="toggle-item">
                  <span>Daily Reports</span>
                  <input type="checkbox" defaultChecked />
                </div>
                <button className="btn-primary">Save Changes</button>
              </div>
              <div className="card settings-card">
                <h3>System Settings</h3>
                <div className="setting-item">
                  <label>Maintenance Mode</label>
                  <input type="checkbox" />
                </div>
                <div className="setting-item">
                  <label>API Key</label>
                  <input type="text" value="sk_live_abc123xyz" readOnly />
                  <button className="btn-secondary">Regenerate</button>
                </div>
                <button className="btn-primary">Save Changes</button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
