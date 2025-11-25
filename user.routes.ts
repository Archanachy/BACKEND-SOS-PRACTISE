import { Router} from 'express';
import { UserController } from '../controllers/user.controller';
const router:Router = Router();


const usercontroller = new UserController()
// GET all users - 
router.get('/users',usercontroller.getAllUsers);
// GET single user - 
router.get('/users/:id', usercontroller.getUserByID)

// POST new user - 
router.post('/users', usercontroller.createNewUser)

// PUT update user - 
router.put('/users/:id', usercontroller.updateUser)

// DELETE user - 
router.delete('/users/:id', usercontroller.deleteUser)

export default router;