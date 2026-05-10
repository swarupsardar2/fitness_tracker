import express from 'express';
import { 
  searchFood, 
  getFoodById, 
  logFood, 
  getDailyLogs, 
  updateLog, 
  deleteLog 
} from '../controllers/foodController';
import { protect } from '../../middleware/authMiddleware';

const router = express.Router();

// Publicly searchable (or protected if you prefer)
router.get('/search', protect, searchFood);
router.get('/details/:id', protect, getFoodById);

// User-specific logs
router.post('/log', protect, logFood);
router.get('/logs/:userId', protect, getDailyLogs);
router.put('/log/:id', protect, updateLog);
router.delete('/log/:id', protect, deleteLog);

export default router;
