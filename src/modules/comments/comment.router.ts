import express, { Router } from "express";
import auth, { userRole } from "../../middleware/auth";
import { commentController } from "./comment.controller";

const router = express.Router();

router.get(
  "/:id",
  auth(userRole.ADMIN, userRole.USER),
  commentController.getCommentById
);

router.get(
  "/author/:authorId",
  auth(userRole.ADMIN, userRole.USER),
  commentController.getCommentByAuthorid
);

router.post(
  "/",
  auth(userRole.ADMIN, userRole.USER),
  commentController.createComment
);

router.delete(
  "/:id",
  auth(userRole.ADMIN, userRole.USER),
  commentController.deleteComment
);

router.patch(
  "/:id",
  auth(userRole.ADMIN, userRole.USER),
  commentController.updatedComment
);

router.patch(
  "/:id/moderate",
  auth(userRole.ADMIN),
  commentController.moderateComment
);

export const commentRouter: Router = router;
