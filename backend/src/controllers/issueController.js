import { Issue } from '../models/Issue.js';
import mongoose from 'mongoose';

const toObjectId = (id) => {
  try {
    return new mongoose.Types.ObjectId(id);
  } catch {
    return null;
  }
};

export const createIssue = async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    if (!title || !description || !category || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const files = req.files || [];
    if (files.length > 3) {
      return res
        .status(400)
        .json({ message: 'You can upload up to 3 images' });
    }

    const images = files.map((file) => `/uploads/${file.filename}`);

    const issue = await Issue.create({
      user: req.user._id,
      title,
      description,
      category,
      location,
      images,
    });

    // Populate user and format response
    await issue.populate('user', 'name email');
    const formattedIssue = {
      ...issue.toObject(),
      userId: issue.user,
    };

    res.status(201).json(formattedIssue);
  } catch (error) {
    console.error('Create issue error:', error);
    res.status(500).json({ message: 'Unable to create issue' });
  }
};

export const getUserIssues = async (req, res) => {
  try {
    const { userId } = req.params;
    const objectId = toObjectId(userId);
    if (!objectId) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    if (req.user.role !== 'admin' && req.user._id.toString() !== userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const issues = await Issue.find({ user: objectId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    // Format response to include userId for frontend compatibility
    const formattedIssues = issues.map(issue => ({
      ...issue.toObject(),
      userId: issue.user,
    }));
    
    res.json(formattedIssues);
  } catch (error) {
    console.error('Get user issues error:', error);
    res.status(500).json({ message: 'Unable to fetch issues' });
  }
};

export const getAllIssues = async (req, res) => {
  try {
    const { status, category, sort = 'desc' } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;

    const issues = await Issue.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: sort === 'asc' ? 1 : -1 });

    // Map to include userId for frontend compatibility
    const formattedIssues = issues.map(issue => ({
      ...issue.toObject(),
      userId: issue.user,
    }));

    res.json(formattedIssues);
  } catch (error) {
    console.error('Get all issues error:', error);
    res.status(500).json({ message: 'Unable to fetch issues' });
  }
};

export const getIssueById = async (req, res) => {
  try {
    const { issueId } = req.params;
    const issue = await Issue.findById(issueId).populate('user', 'name email');
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    if (
      req.user.role !== 'admin' &&
      issue.user._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // Format response to include userId for frontend compatibility
    const formattedIssue = {
      ...issue.toObject(),
      userId: issue.user,
    };

    res.json(formattedIssue);
  } catch (error) {
    console.error('Get issue error:', error);
    res.status(500).json({ message: 'Unable to fetch issue' });
  }
};

export const getRecentIssues = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6; // Default to 6 issues
    const issues = await Issue.find({})
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .limit(limit);

    // Format response to include userId for frontend compatibility
    const formattedIssues = issues.map(issue => ({
      ...issue.toObject(),
      userId: issue.user,
    }));

    res.json(formattedIssues);
  } catch (error) {
    console.error('Get recent issues error:', error);
    res.status(500).json({ message: 'Unable to fetch recent issues' });
  }
};

export const updateIssueStatus = async (req, res) => {
  try {
    const { issueId } = req.params;
    const { status } = req.body;

    if (!['Pending', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const issue = await Issue.findByIdAndUpdate(
      issueId,
      { status },
      { new: true }
    ).populate('user', 'name email');

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Format response to include userId for frontend compatibility
    const formattedIssue = {
      ...issue.toObject(),
      userId: issue.user,
    };

    res.json(formattedIssue);
  } catch (error) {
    console.error('Update issue error:', error);
    res.status(500).json({ message: 'Unable to update issue' });
  }
};

