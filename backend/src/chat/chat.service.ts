import { PipelineStage, Types } from "mongoose";
import { Message } from "./entities/message.entity";
import { User } from "../users/entities/user.entity";
import { GetMessagesQueryDto } from "./dto/get-messages-query.dto";
import { MessageResponse } from "./types/message.types";

interface MessageAggregateDoc {
  _id: Types.ObjectId;
  content: string;
  createdAt: Date;
  sender: {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
  };
}

const senderLookupStages: PipelineStage[] = [
  {
    $lookup: {
      from: "users",
      localField: "sender",
      foreignField: "_id",
      as: "sender",
    },
  },
  { $unwind: "$sender" },
  {
    $project: {
      _id: 1,
      content: 1,
      createdAt: 1,
      sender: {
        _id: "$sender._id",
        firstName: "$sender.firstName",
        lastName: "$sender.lastName",
      },
    },
  },
];

function toMessageResponse(doc: MessageAggregateDoc): MessageResponse {
  return {
    id: doc._id.toString(),
    content: doc.content,
    sender: {
      id: doc.sender._id.toString(),
      firstName: doc.sender.firstName,
      lastName: doc.sender.lastName,
    },
    createdAt: doc.createdAt,
  };
}

export async function getMessages(query: GetMessagesQueryDto) {
  const skip = (query.page - 1) * query.limit;

  const messages = await Message.aggregate<MessageAggregateDoc>([
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: query.limit },
    ...senderLookupStages,
    { $sort: { createdAt: 1 } },
  ]);

  return {
    status: 200 as const,
    body: {
      success: true,
      message: "Messages retrieved successfully",
      data: messages.map(toMessageResponse),
    },
  };
}

export async function sendMessage(userId: string, content: string) {
  const message = await Message.create({
    sender: userId,
    content,
  });

  const [populated] = await Message.aggregate<MessageAggregateDoc>([
    { $match: { _id: message._id } },
    ...senderLookupStages,
  ]);

  return {
    status: 201 as const,
    body: {
      success: true,
      message: "Message sent successfully",
      data: toMessageResponse(populated),
    },
  };
}

export async function getChatStats(onlineCount: number) {
  const [stats] = await Message.aggregate<{
    totalMessages: number;
  }>([
    { $count: "totalMessages" },
  ]);

  const totalUsers = await User.countDocuments();

  return {
    totalUsers,
    totalMessages: stats?.totalMessages ?? 0,
    onlineCount,
  };
}
