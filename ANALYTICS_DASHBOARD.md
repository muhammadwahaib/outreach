# Analytics Dashboard - User Guide

## Overview
The Analytics Dashboard provides real-time insights into your outreach performance, helping you understand what's working and optimize your campaigns.

## Accessing the Dashboard
Navigate to the home page (`/`) after logging in to see the analytics dashboard.

## Dashboard Sections

### 1. Overview Metrics (Top Cards)
**8 key metrics displayed:**
- **Messages Sent** - Total messages sent with reply rate
- **Total Replies** - Number of replies received
- **Engagement Rate** - Percentage of leads who engaged
- **Avg Time to Reply** - How quickly leads respond
- **Total Leads** - Total leads in system
- **Replied Leads** - Leads who have replied
- **Booked Leads** - Leads converted to bookings
- **Message Visibility** - Percentage of messages seen

**Color Coding:**
- Blue - Primary metrics
- Green - Success metrics
- Yellow - Time metrics

### 2. Insights Panel
Auto-generated insights based on your data:
- Channel comparisons (e.g., "EMAIL is 2.4× better than SMS")
- Best performing campaigns
- Delivery rate alerts
- Engagement patterns
- Conversion insights

**Insight Types:**
- 💡 **Highlight** - Important findings
- ✓ **Success** - Positive performance
- ⚠️ **Warning** - Issues to address

### 3. Campaign Performance Table
Shows all campaigns with:
- Campaign name (clickable to view steps)
- Active/Inactive status
- Messages sent
- Replies received
- Reply rate (%)
- Seen rate (%)
- Engagement rate (%)
- Booked leads

**Performance Indicators:**
- Green - Reply rate >= 5% (excellent)
- Yellow - Reply rate >= 2% (good)
- Gray - Reply rate < 2% (needs improvement)

### 4. Channel Comparison
Visual comparison of all channels:
- Channel name (EMAIL, SMS, FACEBOOK, INSTAGRAM)
- Reply rate (large, color-coded)
- Progress bar (relative to best channel)
- Detailed stats:
  - Messages sent
  - Replies
  - Seen rate
  - Engagement rate
  - Failure rate

### 5. Timeline Chart
Shows daily trends over the selected time period:
- **Blue line** - Messages sent per day
- **Green line** - Replies per day
- **Dotted blue** - Messages seen
- **Dotted yellow** - Engagement events

**Interactive:**
- Hover over points to see exact numbers
- Legend shows/hides lines

### 6. Quick Actions
Fast navigation to:
- Manage Campaigns
- View Leads
- Edit Templates
- View Logs

## Date Range Filter

Select time period for analytics:
- **Last 7 Days** - Recent performance
- **Last 30 Days** - Monthly view (default)
- **Last 90 Days** - Quarterly view
- **All Time** - Complete history

Changes apply to all dashboard sections.

## Auto-Refresh

Dashboard automatically refreshes every 60 seconds to show latest data.

**Manual Refresh:**
Click the "↻ Refresh" button in the header.

## Understanding the Metrics

### Reply Rate
```
reply_rate = (total_replies / messages_sent) × 100
```
**Good:** >= 5%  
**Average:** 2-5%  
**Needs Work:** < 2%

### Engagement Rate
```
engagement_rate = (messages_engaged / messages_sent) × 100
```
Includes: seen, clicked, reacted, replied

### Conversion Rate
```
conversion_rate = (booked_leads / contacted_leads) × 100
```
Percentage of contacted leads that book meetings

### Failure Rate
```
failure_rate = (messages_failed / total_messages) × 100
```
**Good:** < 5%  
**Warning:** 5-10%  
**Critical:** > 10%

## ROI Tracking

### Setting Up ROI
1. When creating/editing a campaign, enter "Estimated Cost"
2. When a lead is booked, enter "Estimated Deal Value" on lead detail page
3. View ROI on campaign performance table

### ROI Calculation
```
ROI = (total_deal_value - campaign_cost) / campaign_cost × 100
```

**Example:**
- Campaign cost: $500
- 3 leads booked at $1000 each = $3000
- ROI = ($3000 - $500) / $500 × 100 = 500%

### Additional Metrics
- **Cost per message** - How much each message costs
- **Cost per reply** - Cost to get one reply
- **Cost per booking** - Cost to book one meeting

## Best Practices

### 1. Monitor Reply Rates
- Check which campaigns have highest reply rates
- Focus resources on high-performing campaigns
- Pause or optimize low-performing campaigns

### 2. Compare Channels
- See which channels work best for your audience
- Adjust channel mix in campaign steps
- Allocate budget to best-performing channels

### 3. Watch Timeline Trends
- Identify best days/times for sending
- Adjust campaign schedules based on patterns
- Plan campaigns around high-response periods

### 4. Act on Insights
- Read auto-generated insights daily
- Address warnings (high failure rates)
- Replicate success patterns

### 5. Track ROI
- Enter costs for all campaigns
- Update deal values when leads book
- Use ROI to justify outreach spend

## Troubleshooting

### No Data Showing
- Ensure campaigns are active
- Check that messages have been sent
- Verify OutreachLog has entries

### Low Reply Rates
- Review message templates
- Check send times (use timezone settings)
- Verify lead quality
- Test different channels

### High Failure Rates
- Check email/SMS configuration
- Verify lead contact information
- Review channel permissions

### Insights Not Appearing
- Need at least 2 campaigns or channels for comparisons
- Need minimum data volume (10+ messages)
- Check date range filter

## Support

For questions or issues:
1. Check OutreachLog to verify data accuracy
2. Review campaign settings
3. Check lead channel permissions
4. Verify webhook configuration

---

**The analytics dashboard updates in real-time as your campaigns run, giving you instant visibility into performance.**
