import React, { useState, useEffect } from 'react';
import { leadsAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import SearchInput from '../components/SearchInput';
import { TableSkeleton } from '../components/LoadingSpinner';
import { useToast } from '../hooks/useToast';
import { LeadsIcon } from '../components/Icons';
import './Leads.css';

export default function Leads() {
  const toast = useToast();
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const [importLoading, setImportLoading] = useState(false);

  useEffect(() => {
    loadLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  useEffect(() => {
    let filtered = leads;

    if (statusFilter) {
      filtered = filtered.filter(lead => lead.status === statusFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(lead =>
        lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.last_name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredLeads(filtered);
  }, [searchQuery, statusFilter, leads]);

  const loadLeads = async () => {
    try {
      setLoading(true);
      const response = await leadsAPI.getAll(statusFilter);
      // Handle paginated response
      const data = Array.isArray(response.data) ? response.data : (response.data?.results || []);
      setLeads(data);
    } catch (error) {
      console.error('Failed to load leads:', error);
      if (error.response?.status === 403) {
        toast.warning('Authentication required. Please login.');
      } else {
        toast.error('Failed to load leads. Check console for details.');
      }
    } finally {
      setLoading(false);
    }
  };

  const pauseLead = async (id) => {
    if (!window.confirm('Pause this lead? Outreach will stop.')) {
      return;
    }

    try {
      setActionLoading(`pause-${id}`);
      await leadsAPI.pause(id);
      toast.success('Lead paused successfully');
      loadLeads();
    } catch (error) {
      console.error('Failed to pause lead:', error);
      toast.error('Failed to pause lead. Check console for details.');
    } finally {
      setActionLoading(null);
    }
  };

  const resumeLead = async (id) => {
    if (!window.confirm('Resume this lead? Outreach will continue.')) {
      return;
    }

    try {
      setActionLoading(`resume-${id}`);
      await leadsAPI.resume(id);
      toast.success('Lead resumed successfully');
      loadLeads();
    } catch (error) {
      console.error('Failed to resume lead:', error);
      toast.error('Failed to resume lead. Check console for details.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleImportLeads = async () => {
    if (!window.confirm('Import leads from Google Sheets? This will process all rows in the Leads_Import sheet.')) {
      return;
    }

    try {
      setImportLoading(true);
      const response = await leadsAPI.importFromSheets({
        dry_run: false
      });
      
      const results = response.data.results || {};
      const message = response.data.message || 'Import completed';
      
      toast.success(`${message}. Check console for details.`);
      console.log('Import results:', results);
      
      // Reload leads after import
      loadLeads();
    } catch (error) {
      console.error('Failed to import leads:', error);
      const errorMsg = error.response?.data?.error || 
                      error.response?.data?.detail || 
                      'Failed to import leads. Check console for details.';
      toast.error(errorMsg);
    } finally {
      setImportLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="content-wrapper">
        <div className="page-header">
          <h1 className="page-title">Leads</h1>
        </div>
        <Card>
          <TableSkeleton rows={5} cols={6} />
        </Card>
      </div>
    );
  }

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">Manage your lead database</p>
        </div>
        <div className="page-actions">
          <Button 
            variant="primary" 
            onClick={handleImportLeads}
            loading={importLoading}
          >
            Import from Google Sheets
          </Button>
        </div>
      </div>

      <Card>
        <div className="filters-section">
          <div className="filter-group">
            <label className="filter-label">Status Filter</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="ENGAGED">Engaged</option>
              <option value="REPLIED">Replied</option>
              <option value="BOOKED">Booked</option>
              <option value="NOT_INTERESTED">Not Interested</option>
              <option value="DEAD">Dead</option>
            </select>
          </div>
          <div className="filter-group" style={{ flex: 1, maxWidth: '400px' }}>
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
            />
          </div>
        </div>
      </Card>

      {filteredLeads.length === 0 ? (
        <Card>
          <div className="empty-state">
            <div className="empty-state-icon">
              <LeadsIcon size={48} style={{ opacity: 0.5 }} />
            </div>
            <div className="empty-state-title">
              {searchQuery || statusFilter ? 'No leads found' : 'No leads yet'}
            </div>
            <div className="empty-state-description">
              {searchQuery || statusFilter
                ? 'Try adjusting your filters'
                : 'Import leads from Google Sheets or add them manually'}
            </div>
          </div>
        </Card>
      ) : (
        <Card padding={false}>
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Next Action</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map(lead => (
                  <tr key={lead.id}>
                    <td>
                      <div className="lead-name">
                        <strong>{lead.first_name} {lead.last_name}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="text-secondary">{lead.email}</span>
                    </td>
                    <td>
                      <span className={`status-badge status-${lead.status?.toLowerCase()}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>
                      <span className="badge">{lead.priority_score || 0}</span>
                    </td>
                    <td>
                      <span className="text-secondary">
                        {lead.next_action_date
                          ? new Date(lead.next_action_date).toLocaleString()
                          : 'N/A'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => pauseLead(lead.id)}
                          loading={actionLoading === `pause-${lead.id}`}
                          disabled={lead.status === 'DEAD' || lead.status === 'NOT_INTERESTED'}
                        >
                          Pause
                        </Button>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => resumeLead(lead.id)}
                          loading={actionLoading === `resume-${lead.id}`}
                        >
                          Resume
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
