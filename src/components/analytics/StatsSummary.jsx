import React from 'react';
import Card from '../Card';
import './StatsSummary.css';

export default function StatsSummary({ overview }) {
  if (!overview) return null;

  const stats = [
    {
      label: 'Delivery Rate',
      value: `${(100 - overview.failure_rate).toFixed(1)}%`,
      description: `${overview.messages_sent - overview.messages_failed} delivered`,
      colorClass: overview.failure_rate < 5 ? 'success' : overview.failure_rate < 10 ? 'warning' : 'danger'
    },
    {
      label: 'Reply Rate',
      value: `${overview.reply_rate}%`,
      description: `${overview.total_replies} replies from ${overview.messages_sent} sent`,
      colorClass: overview.reply_rate >= 5 ? 'success' : overview.reply_rate >= 2 ? 'warning' : 'neutral'
    },
    {
      label: 'Engagement Rate',
      value: `${overview.engagement_rate}%`,
      description: `${overview.messages_engaged} engaged`,
      colorClass: overview.engagement_rate >= 15 ? 'success' : overview.engagement_rate >= 5 ? 'warning' : 'neutral'
    },
    {
      label: 'Conversion Rate',
      value: `${overview.conversion_rate}%`,
      description: `${overview.booked_leads} booked from ${overview.contacted_leads} contacted`,
      colorClass: overview.conversion_rate >= 5 ? 'success' : overview.conversion_rate >= 2 ? 'warning' : 'neutral'
    }
  ];

  return (
    <Card>
      <h2 className="card-title">Performance Summary</h2>
      <div className="stats-summary-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className={`stat-summary-item stat-${stat.colorClass}`}>
            <div className="stat-summary-value">{stat.value}</div>
            <div className="stat-summary-label">{stat.label}</div>
            <div className="stat-summary-description">{stat.description}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
