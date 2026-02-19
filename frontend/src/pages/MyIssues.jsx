import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { issuesAPI } from '../lib/api';
import IssueCard from '../components/IssueCard';

const MyIssues = () => {
  const { user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const userId = user?._id || user?.id;
    if (user && userId) {
      fetchIssues();
      // Refresh every 30 seconds to check for status updates
      const interval = setInterval(fetchIssues, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchIssues = async () => {
    const userId = user?._id || user?.id;
    if (!user || !userId) {
      setError('User not found');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await issuesAPI.getUserIssues(userId);
      setIssues(response.data || []);
      setError('');
    } catch (err) {
      console.error('Fetch issues error:', err);
      setError(err.response?.data?.message || 'Failed to fetch issues');
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-600">Loading your issues...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Issues</h1>
      
      {error && (
        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {issues.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-600">You haven't reported any issues yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map((issue) => (
            <IssueCard key={issue._id} issue={issue} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyIssues;

