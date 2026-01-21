import { CommnetStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";

const createComment = async (payload: {
  content: string;
  postId: string;
  authorId: string;
  parentId?: string;
}) => {
  await prisma.post.findUniqueOrThrow({
    where: {
      id: payload.postId,
    },
  });
  if (payload.parentId) {
    await prisma.comment.findUniqueOrThrow({
      where: {
        id: payload.parentId,
      },
    });
  }
  return await prisma.comment.create({
    data: payload,
  });
};

const getCommentById = async (id: string) => {
  return await prisma.comment.findUnique({
    where: {
      id,
    },
    include: {
      post: {
        select: {
          id: true,
          title: true,
          views: true,
        },
      },
    },
  });
};

const getCommentByAuthorid = async (authorId: string) => {
  return await prisma.comment.findMany({
    where: {
      authorId: authorId,
    },
    orderBy: {
      createdAt: "desc",
    },
    include: {
      post: {
        select: {
          title: true,
          views: true,
        },
      },
    },
  });
};

const deleteComment = async (id: string, userId: string) => {
  const commentData = await prisma.comment.findFirst({
    where: {
      id,
      authorId: userId,
    },
    select: {
      id: true,
    },
  });

  if (!commentData) {
    throw new Error("Your provided input in invalid!");
  }

  return await prisma.comment.delete({
    where: {
      id: commentData.id,
    },
  });
};

const updatedComment = async (
  id: string,
  userId: string,
  data: { conten?: string; status?: CommnetStatus }
) => {
  const commentData = await prisma.comment.findFirst({
    where: {
      id,
      authorId: userId,
    },
    select: {
      id: true,
    },
  });
  if (!commentData) {
    throw new Error("Your provided input in invalid!");
  }

  return await prisma.comment.update({
    where: {
      id: commentData.id,
    },
    data: data,
  });
};

const moderateComment = async (id: string, data: { status: CommnetStatus }) => {
  const commentData = await prisma.comment.findUniqueOrThrow({
    where: {
      id,
    },
    select: {
      id: true,
      status: true,
    },
  });

  if (commentData.status === data.status) {
    throw new Error(
      `Your provided status (${data.status}) is already up to date.`
    );
  }

  return await prisma.comment.update({
    where: {
      id,
    },
    data,
  });
};

export const commentService = {
  createComment,
  getCommentById,
  getCommentByAuthorid,
  deleteComment,
  updatedComment,
  moderateComment,
};
