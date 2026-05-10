import { Request, Response } from 'express';
import FoodLibrary from '../models/FoodLibrary';
import FoodLog from '../models/FoodLog';

export const searchFood = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const foods = await FoodLibrary.find({
      name: { $regex: q as string, $options: 'i' }
    }).limit(10);
    
    res.json(foods);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFoodById = async (req: Request, res: Response) => {
  try {
    const food = await FoodLibrary.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const logFood = async (req: Request, res: Response) => {
  try {
    const logEntry = new FoodLog(req.body);
    await logEntry.save();
    res.status(201).json(logEntry);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getDailyLogs = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const logs = await FoodLog.find({
      userId,
      loggedAt: { $gte: startOfDay }
    });
    res.json(logs);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLog = async (req: Request, res: Response) => {
  try {
    const log = await FoodLog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(log);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLog = async (req: Request, res: Response) => {
  try {
    await FoodLog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Log deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
