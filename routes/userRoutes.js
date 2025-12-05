import express from 'express';
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController.js';


const router = express.Router();

router.get('/allusers', getUsers);
router.get('/:id', getUser);
router.post('/addUser', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

// Customer EndPoint


export default router;
