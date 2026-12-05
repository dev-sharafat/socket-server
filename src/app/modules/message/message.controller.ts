import catchAsync from '../../utils/catch_async.js';
import manageResponse from '../../utils/manage_response.js';
import { MessageService } from './message.service.js';

const getGroupMessages = catchAsync(async (req, res) => {
  const result = await MessageService.getGroupMessagesFromDb(req);
  manageResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Messages retrieved successfully',
    data: result,
  });
});

export const MessageController = {
  getGroupMessages,
};
