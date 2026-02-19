import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { issuesAPI, getServerBaseURL } from '../lib/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const IssueDetail = () => {
  const { issueId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchIssue();
  }, [issueId]);

  useEffect(() => {
    if (issue) {
      setStatus(issue.status);
    }
  }, [issue]);

  const fetchIssue = async () => {
    try {
      const response = await issuesAPI.getIssue(issueId);
      setIssue(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch issue details');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!user || user.role !== 'admin') return;

    setUpdating(true);
    try {
      await issuesAPI.updateStatus(issueId, status);
      await fetchIssue();
      alert('Status updated successfully!');
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-600">Loading issue details...</div>
        </div>
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="text-red-600">{error || 'Issue not found'}</div>
        </div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar user={user} />
        <main className="flex-1 p-8">
          <button
            onClick={() => navigate(isAdmin ? '/admin/dashboard' : '/dashboard/my-issues')}
            className="mb-4 text-blue-600 hover:text-blue-800"
          >
            ← Back
          </button>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-3xl font-bold text-gray-900">{issue.title}</h1>
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  issue.status === 'Resolved'
                    ? 'bg-green-100 text-green-800'
                    : issue.status === 'In Progress'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {issue.status}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-700">{issue.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Category</h3>
                <p className="text-gray-900">{issue.category}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Location</h3>
                <p className="text-gray-900">{issue.location}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Created</h3>
                <p className="text-gray-900">{formatDate(issue.createdAt)}</p>
              </div>
              {(issue.userId?.name || issue.user?.name) && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Reported By</h3>
                  <p className="text-gray-900">{issue.userId?.name || issue.user?.name}</p>
                </div>
              )}
            </div>

            {issue.images && issue.images.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Images</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {issue.images.map((image, index) => (
                    <img
                      key={index}
                      src={`${getServerBaseURL()}${image}`}
                      alt={`Issue image ${index + 1}`}
                      className="w-full h-48 object-cover rounded-md"
                      onError={(e) => {
                        console.error('Image load error:', e.target.src);
                        e.target.style.display = 'none';
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {isAdmin && (
              <div className="border-t pt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h2>
                <div className="flex items-center space-x-4">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <button
                    onClick={handleStatusUpdate}
                    disabled={updating || status === issue.status}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {updating ? 'Updating...' : 'Update Status'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default IssueDetail;

