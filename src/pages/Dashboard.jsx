import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { campaignsAPI, leadsAPI, logsAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CampaignsIcon,
  LeadsIcon,
  SendIcon,
  MessageIcon,
  ClockIcon,
  SuccessIcon,
  ErrorIcon,
} from '../components/Icons';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState({
    campaigns: 0,
    activeCampaigns: 0,
    leads: 0,
    activeLeads: 0,
    sentToday: 0,
    repliesToday: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load campaigns
      const campaignsRes = await campaignsAPI.getAll();
      const campaigns = Array.isArray(campaignsRes.data) 
        ? campaignsRes.data 
        : (campaignsRes.data?.results || []);
      
      // Load leads
      const leadsRes = await leadsAPI.getAll();
      const leads = Array.isArray(leadsRes.data) 
        ? leadsRes.data 
        : (leadsRes.data?.results || []);
      
      // Load recent logs
      const logsRes = await logsAPI.getAll({});
      const logs = Array.isArray(logsRes.data) 
        ? logsRes.data 
        : (logsRes.data?.results || []);
      
      const today = new Date().toDateString();
      const sentToday = logs.filter(log => 
        log.sent_at && new Date(log.sent_at).toDateString() === today
      ).length;
      
      const repliesToday = logs.filter(log => 
        log.reply_received && log.sent_at && new Date(log.sent_at).toDateString() === today
      ).length;

      setStats({
        campaigns: campaigns.length,
        activeCampaigns: campaigns.filter(c => c.active).length,
        leads: leads.length,
        activeLeads: leads.filter(l => 
          l.status !== 'DEAD' && l.status !== 'NOT_INTERESTED'
        ).length,
        sentToday,
        repliesToday,
      });

      setRecentActivity(logs.slice(0, 10));
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="content-wrapper">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your outreach campaigns</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Card className="stat-card stat-primary">
          <div className="stat-content">
            <div className="stat-icon">
              <CampaignsIcon size={48} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{stats.campaigns}</div>
              <div className="stat-label">Total Campaigns</div>
              <div className="stat-sublabel">{stats.activeCampaigns} active</div>
            </div>
          </div>
        </Card>

        <Card className="stat-card stat-success">
          <div className="stat-content">
            <div className="stat-icon">
              <LeadsIcon size={48} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{stats.leads}</div>
              <div className="stat-label">Total Leads</div>
              <div className="stat-sublabel">{stats.activeLeads} active</div>
            </div>
          </div>
        </Card>

        <Card className="stat-card stat-info">
          <div className="stat-content">
            <div className="stat-icon">
              <SendIcon size={48} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{stats.sentToday}</div>
              <div className="stat-label">Sent Today</div>
              <div className="stat-sublabel">Last 24 hours</div>
            </div>
          </div>
        </Card>

        <Card className="stat-card stat-warning">
          <div className="stat-content">
            <div className="stat-icon">
              <MessageIcon size={48} />
            </div>
            <div className="stat-info">
              <div className="stat-value">{stats.repliesToday}</div>
              <div className="stat-label">Replies Today</div>
              <div className="stat-sublabel">Last 24 hours</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="dashboard-content">
        <Card title="Quick Actions" className="quick-actions-card">
          <div className="quick-actions">
            <Link to="/campaigns">
              <Button variant="primary">Manage Campaigns</Button>
            </Link>
            <Link to="/leads">
              <Button variant="secondary">View Leads</Button>
            </Link>
            <Link to="/templates">
              <Button variant="secondary">Edit Templates</Button>
            </Link>
            <Link to="/logs">
              <Button variant="ghost">View Logs</Button>
            </Link>
          </div>
        </Card>

        <Card title="Recent Activity" className="activity-card">
          {recentActivity.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <MessageIcon size={48} style={{ opacity: 0.5 }} />
              </div>
              <div className="empty-state-title">No recent activity</div>
              <div className="empty-state-description">
                Outreach logs will appear here once campaigns start running
              </div>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivity.map((log) => {
                const StatusIcon = log.status === 'SENT' ? SuccessIcon : log.status === 'FAILED' ? ErrorIcon : ClockIcon;
                return (
                <div key={log.id} className="activity-item">
                  <div className="activity-icon">
                    <StatusIcon size={24} />
                  </div>
                  <div className="activity-content">
                    <div className="activity-title">
                      {log.lead_email} - {log.campaign_name}
                    </div>
                    <div className="activity-meta">
                      {log.channel} • {log.sent_at ? new Date(log.sent_at).toLocaleString() : 'Pending'}
                    </div>
                  </div>
                  <div className={`activity-status status-${log.status?.toLowerCase()}`}>
                    {log.status}
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

