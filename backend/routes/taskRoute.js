import {Router} from "express";
import { authenticate } from "../middlewares/authenticateMiddleware.js";
import { createTask, deleteTask, getAllTask, getTaskRelatedToUser, updateTask } from "../controllers/taskController.js";
import isAuthorized from "../middlewares/roleMiddleware.js";

const router = Router();

router.route('/').post(authenticate, createTask)
                 .get(authenticate, getAllTask);

// router.route('/user').get(authenticate, getTaskRelatedToUser);

router.route('/:id').delete(authenticate, deleteTask)
                    .put(authenticate, updateTask)
                    .get(authenticate, getTaskRelatedToUser);


export default router;