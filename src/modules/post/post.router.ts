import express from "express";
import auth, { userRole } from "../../middleware/auth";
import { postController } from "./post.controller";

const router = express.Router();

router.get("/", postController.getAllPost);

router.get("/:id", postController.getPostById);

router.get(
  "/my/posts",
  auth(userRole.USER, userRole.ADMIN),
  postController.getMyPosts
);

router.post("/", auth(userRole.USER), postController.createPost);

router.patch(
  "/:id",
  auth(userRole.USER, userRole.ADMIN),
  postController.updatePost
);

router.delete(
  "/:id",
  auth(userRole.USER, userRole.ADMIN),
  postController.deletePost
);

router.get(
  "/post/state",
  auth(userRole.USER, userRole.ADMIN),
  postController.getState
);

export const postRouter = router;
