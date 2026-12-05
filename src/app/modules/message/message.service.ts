import type { Prisma } from '@prisma/client';
import type { Request } from 'express';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../utils/app_error.js';
import { getGroupMessagesQuerySchema } from './message.validation.js';

type CreateTextMessageInput = {
  groupId: string;
  senderId: string;
  content: string;
};

const createTextMessageInDb = async ({ groupId, senderId, content }: CreateTextMessageInput) => {
  return prisma.message.create({
    data: {
      groupId,
      senderId,
      content,
      type: 'TEXT',
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

const getGroupMessagesFromDb = async (req: Request) => {
  const groupId = req.params.groupId;
  if (typeof groupId !== 'string' || !groupId) {
    throw new AppError('Group ID is required', 400);
  }

  const { cursor, limit } = getGroupMessagesQuerySchema.parse(req.query);

  const rows = await prisma.message.findMany({
    where: { groupId },
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  const hasMore = rows.length > limit;
  const messages = hasMore ? rows.slice(0, limit) : rows;
  const nextCursor = hasMore ? (messages[messages.length - 1]?.id ?? null) : null;

  return {
    messages,
    nextCursor,
    hasMore,
  };
};

const createSystemMessageInTx = async (
  tx: Prisma.TransactionClient,
  { groupId, senderId, content }: CreateTextMessageInput,
) => {
  return tx.message.create({
    data: {
      groupId,
      senderId,
      content,
      type: 'SYSTEM',
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const MessageService = {
  createTextMessageInDb,
  getGroupMessagesFromDb,
  createSystemMessageInTx,
};
