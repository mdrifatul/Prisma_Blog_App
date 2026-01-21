import { Request, Response } from "express";
import { commentService } from "./comment.service";

const createComment = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    req.body.authorId = user?.id;
    const result = await commentService.createComment(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Post creation failed",
      details: error,
    });
  }
};

const getCommentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await commentService.getCommentById(id as string);
    res.status(202).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Get comment failed",
      details: error,
    });
  }
};

const getCommentByAuthorid = async (req: Request, res: Response) => {
  try {
    const { authorId } = req.params;
    const result = await commentService.getCommentByAuthorid(
      authorId as string
    );
    res.status(202).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Get comment failed",
      details: error,
    });
  }
};

const deleteComment = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const { id } = req.params;
    const result = await commentService.deleteComment(
      id as string,
      user?.id as string
    );
    res.status(202).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Failed to delete comment",
      details: error,
    });
  }
};

const updatedComment = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const { id } = req.params;
    const data = req.body;
    const result = await commentService.updatedComment(
      id as string,
      user?.id as string,
      data
    );
    res.status(202).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Failed to delete comment",
      details: error,
    });
  }
};

const moderateComment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await commentService.moderateComment(id as string, req.body);
    res.status(200).json(result);
  } catch (e) {
    const errorMessage =
      e instanceof Error ? e.message : "Comment update failed!"; // you can use it in very controller
    res.status(400).json({
      error: errorMessage,
      details: e,
    });
  }
};

export const commentController = {
  createComment,
  getCommentById,
  getCommentByAuthorid,
  deleteComment,
  updatedComment,
  moderateComment,
};
