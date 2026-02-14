import { Router } from 'express';
import { createMission, getMissions, addActivity, getActivities, optimize } from '../data/aspen.js';
const router = Router();

router.get('/missions', (req, res) => res.json(getMissions()));
router.get('/activities', (req, res) => res.json(getActivities(req.query.missionId)));
router.post('/missions', (req, res) => res.status(201).json(createMission(req.body.name)));
router.post('/activities', (req, res) => {
  const { missionId, name, start, duration, type } = req.body;
  res.status(201).json(addActivity(missionId, name, start, duration, type));
});
router.post('/optimize/:missionId', (req, res) => res.json(optimize(req.params.missionId)));

export default router;
