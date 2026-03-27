import { Router, type IRouter } from "express";
import healthRouter from "./health";
import postsRouter from "./posts";
import contactsRouter from "./contacts";

const router: IRouter = Router();

router.use(healthRouter);
router.use(postsRouter);
router.use(contactsRouter);

export default router;
