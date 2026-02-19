import { useState } from 'react';
import { Link } from 'react-router-dom';
import { issuesAPI, getServerBaseURL } from '../lib/api';

const AdminIssueCard = ({ issue, onStatusUpdate }) => {
  const [status, setStatus] = useState(issue.status);
  const [updating, setUpdating] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setUpdating(true);

    try {
      await issuesAPI.updateStatus(issue._id, newStatus);
      if (onStatusUpdate) {
        onStatusUpdate();
      }
    } catch (err) {
      console.error('Update status error:', err);
      setStatus(issue.status); // Revert on error
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{issue.title}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
            status
          )}`}
        >
          {status}
        </span>
      </div>
      <p className="text-gray-600 mb-2 line-clamp-2">{issue.description}</p>
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span>Category: {issue.category}</span>
        <span>{formatDate(issue.createdAt)}</span>
      </div>
      {issue.images && issue.images.length > 0 && (
        <div className="mb-4">
          <img
            src={`${getServerBaseURL()}${issue.images[0]}`}
            alt={issue.title}
            className="w-full h-48 object-cover rounded-md"
            onError={(e) => {
              console.error('Image load error:', e.target.src);
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Update Status
        </label>
        <select
          value={status}
          onChange={handleStatusChange}
          disabled={updating}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">Location: {issue.location}</span>
        {issue.userId?.name && (
          <span className="text-sm text-gray-500">By: {issue.userId.name}</span>
        )}
        <Link
          to={`/admin/issues/${issue._id}`}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default AdminIssueCard;


