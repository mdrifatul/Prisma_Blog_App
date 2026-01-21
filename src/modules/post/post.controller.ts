import { NextFunction, Request, Response } from "express";
import { PostStatus } from "../../../generated/prisma/enums";
import paginationSortingHelper from "../../helpers/paginationSortingHelper";
import { userRole } from "../../middleware/auth";
import { postService } from "./post.service";

const createPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(400).json({
        error: "Unauthorize!",
      });
    }
    const result = await postService.createPost(req.body, req.user.id);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const getAllPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search } = req.query;
    const searchString = typeof search === "string" ? search : undefined;
    const tags = req.query.tags ? (req.query.tags as string).split(",") : [];

    const isFeatured = req.query.isFeatured
      ? req.query.isFeatured === "true"
        ? true
        : req.query.isFeatured === "false"
        ? false
        : undefined
      : undefined;

    const status = req.query.status as PostStatus | undefined;

    const authorId = req.query.authorId as string | undefined;

    const { page, limit, skip, sortBy, sortOrder } = paginationSortingHelper(
      req.query
    );

    const allpost = await postService.getAllPost({
      search: searchString,
      tags,
      isFeatured,
      status,
      authorId,
      page,
      limit,
      skip,
      sortBy,
      sortOrder,
    });

    res.status(201).json(allpost);
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new Error("Id required");
    }
    const result = await postService.getPostById(id);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const getMyPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req?.user;
    if (!user) {
      throw new Error("You are unauthorized!");
    }
    const result = await postService.getMyPosts(user.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      throw new Error("You are unauthorized!");
    }

    const { id } = req.params;
    const isAdmin = user.role === userRole.ADMIN;
    const result = await postService.updatePost(
      id as string,
      req.body,
      user.id,
      isAdmin
    );
    res.status(200).json(result);
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : "Post update failed!";
    next(e);
  }
};

const deletePost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user;
    if (!user) {
      throw new Error("You are unauthorized!");
    }

    const { id } = req.params;
    const isAdmin = user.role === userRole.ADMIN;
    const result = await postService.deletePost(id as string, user.id, isAdmin);
    res.status(200).json(result);
  } catch (e) {
    next(e);
  }
};

const getState = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await postService.getState();
    res.status(200).json(result);
  } catch (e) {
    next(e);

    // const errorMessage =
    //   e instanceof Error ? e.message : "States fetch failed!";
    // res.status(400).json({
    //   error: errorMessage,
    //   details: e,
    // });
  }
};

export const postController = {
  createPost,
  getAllPost,
  getPostById,
  getMyPosts,
  updatePost,
  deletePost,
  getState,
};
