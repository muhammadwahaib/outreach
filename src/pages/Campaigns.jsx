import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { campaignsAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import SearchInput from '../components/SearchInput';
import { TableSkeleton } from '../components/LoadingSpinner';
import { useToast } from '../hooks/useToast';
import { CampaignsIcon } from '../components/Icons';
import './Campaigns.css';

export default function Campaigns() {
  const navigate = useNavigate();
  const toast = useToast();
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    goal: ''
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    loadCampaigns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = campaigns.filter(campaign =>
        campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        campaign.goal?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCampaigns(filtered);
    } else {
      setFilteredCampaigns(campaigns);
    }
  }, [searchQuery, campaigns]);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const response = await campaignsAPI.getAll();
      // Handle paginated response
      const data = Array.isArray(response.data) ? response.data : (response.data?.results || []);
      setCampaigns(data);
      setFilteredCampaigns(data);
    } catch (error) {
      console.error('Failed to load campaigns:', error);
      if (error.response?.status === 403) {
        toast.warning('Authentication required. Please login.');
      } else {
        toast.error('Failed to load campaigns. Check console for details.');
      }
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Campaign name is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix form errors');
      return;
    }

    try {
      setActionLoading('save');
      const data = {
        name: formData.name.trim(),
        goal: formData.goal.trim() || '',
        active: false // Safety: New campaigns start inactive
      };

      if (editingCampaign) {
        await campaignsAPI.update(editingCampaign.id, data);
        toast.success('Campaign updated successfully');
      } else {
        await campaignsAPI.create(data);
        toast.success('Campaign created successfully');
      }
      
      setShowModal(false);
      setEditingCampaign(null);
      setFormData({ name: '', goal: '' });
      setFormErrors({});
      loadCampaigns();
    } catch (error) {
      console.error('Failed to save campaign:', error);
      const errorMsg = error.response?.data?.name?.[0] || 
                      error.response?.data?.detail || 
                      'Failed to save campaign. Check console for details.';
      toast.error(errorMsg);
    } finally {
      setActionLoading(null);
    }
  };

  const handleNew = () => {
    setEditingCampaign(null);
    setFormData({ name: '', goal: '' });
    setFormErrors({});
    setShowModal(true);
  };

  const handleEdit = (campaign) => {
    setEditingCampaign(campaign);
    setFormData({
      name: campaign.name || '',
      goal: campaign.goal || ''
    });
    setFormErrors({});
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingCampaign(null);
    setFormData({ name: '', goal: '' });
    setFormErrors({});
  };

  const toggleActive = async (id) => {
    const campaign = campaigns.find(c => c.id === id);
    const action = campaign?.active ? 'pause' : 'activate';
    
    if (!window.confirm(`Are you sure you want to ${action} this campaign?`)) {
      return;
    }

    try {
      setActionLoading(id);
      await campaignsAPI.toggleActive(id);
      toast.success(`Campaign ${action === 'pause' ? 'paused' : 'activated'} successfully`);
      loadCampaigns();
    } catch (error) {
      console.error('Failed to toggle campaign:', error);
      toast.error('Failed to toggle campaign. Check console for details.');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="content-wrapper">
        <div className="page-header">
          <h1 className="page-title">Campaigns</h1>
        </div>
        <Card>
          <TableSkeleton rows={5} cols={5} />
        </Card>
      </div>
    );
  }

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campaigns</h1>
          <p className="page-subtitle">Manage your outreach campaigns</p>
        </div>
        <div className="page-actions">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campaigns..."
            style={{ maxWidth: '300px' }}
          />
          <Button variant="primary" onClick={handleNew}>
            + Create Campaign
          </Button>
        </div>
      </div>

      {filteredCampaigns.length === 0 ? (
        <Card>
          <div className="empty-state">
            <div className="empty-state-icon">
              <CampaignsIcon size={48} style={{ opacity: 0.5 }} />
            </div>
            <div className="empty-state-title">
              {searchQuery ? 'No campaigns found' : 'No campaigns yet'}
            </div>
            <div className="empty-state-description">
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Create your first campaign to get started with automated outreach'}
            </div>
            {!searchQuery && (
              <Button variant="primary" onClick={handleNew} style={{ marginTop: 'var(--spacing-lg)' }}>
                Create First Campaign
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <Card padding={false}>
          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Goal</th>
                  <th>Steps</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map(campaign => (
                  <tr key={campaign.id}>
                    <td>
                      <div className="campaign-name">
                        <strong>{campaign.name}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="text-secondary">{campaign.goal || 'N/A'}</span>
                    </td>
                    <td>
                      <span className="badge">{campaign.steps_count || 0}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${campaign.active ? 'status-active' : 'status-inactive'}`}>
                        {campaign.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <span className="text-secondary">
                        {campaign.created_at ? new Date(campaign.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <Button
                          variant={campaign.active ? 'warning' : 'success'}
                          size="sm"
                          onClick={() => toggleActive(campaign.id)}
                          loading={actionLoading === campaign.id}
                        >
                          {campaign.active ? 'Pause' : 'Activate'}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate(`/campaigns/${campaign.id}/steps`)}
                        >
                          Manage Steps
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(campaign)}
                        >
                          Edit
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

      <Modal 
        show={showModal} 
        onClose={handleClose} 
        title={editingCampaign ? 'Edit Campaign' : 'Create Campaign'} 
        width="600px"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Campaign Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            error={formErrors.name}
            placeholder="e.g., Q1 Email Outreach"
            autoFocus
          />

          <Input
            label="Goal (Optional)"
            type="textarea"
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            placeholder="Describe the purpose of this campaign..."
            rows={4}
          />

          <div style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            gap: 'var(--spacing-md)', 
            marginTop: 'var(--spacing-xl)' 
          }}>
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={actionLoading === 'save'}>
              {editingCampaign ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
