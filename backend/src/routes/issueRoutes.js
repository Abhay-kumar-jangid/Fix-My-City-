import { Router } from 'express';
import {
  createIssue,
  getUserIssues,
  getAllIssues,
  getIssueById,
  updateIssueStatus,
  getRecentIssues,
} from '../controllers/issueController.js';
import { authenticate, authorizeRole } from '../middleware/authMiddleware.js';
import { issueUpload } from '../middleware/uploadMiddleware.js';

const router = Router();

// Public route for recent issues (for home page)
router.get('/recent', getRecentIssues);

router.post(
  '/',
  authenticate,
  issueUpload.array('images', 3),
  createIssue
);

router.get('/user/:userId', authenticate, getUserIssues);

router.get('/', authenticate, authorizeRole('admin'), getAllIssues);
router.get('/:issueId', authenticate, getIssueById);

router.put(
  '/:issueId/status',
  authenticate,
  authorizeRole('admin'),
  updateIssueStatus
);

export default router;


