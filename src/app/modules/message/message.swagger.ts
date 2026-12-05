export const messageSwaggerSchemas = {
  MessageSender: {
    type: 'object',
    properties: {
      id: {
        type: 'string',
        example: '665f1a2b3c4d5e6f7a8b9c01',
      },
      name: {
        type: 'string',
        example: 'John Doe',
      },
      email: {
        type: 'string',
        format: 'email',
        example: 'john.doe@example.com',
      },
    },
  },
  MessageItem: {
    type: 'object',
    properties: {
      id: {
        type: 'string',
        example: '665f1a2b3c4d5e6f7a8b9c99',
      },
      groupId: {
        type: 'string',
        example: '665f1a2b3c4d5e6f7a8b9c0d',
      },
      senderId: {
        type: 'string',
        example: '665f1a2b3c4d5e6f7a8b9c01',
      },
      content: {
        type: 'string',
        example: 'Hello everyone!',
      },
      type: {
        type: 'string',
        enum: ['TEXT', 'SYSTEM'],
        example: 'TEXT',
      },
      createdAt: {
        type: 'string',
        format: 'date-time',
        example: '2026-12-06T00:00:00.000Z',
      },
      sender: {
        $ref: '#/components/schemas/MessageSender',
      },
    },
  },
  GetGroupMessagesSuccessResponse: {
    type: 'object',
    properties: {
      success: {
        type: 'boolean',
        example: true,
      },
      message: {
        type: 'string',
        example: 'Messages retrieved successfully',
      },
      data: {
        type: 'object',
        properties: {
          messages: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/MessageItem',
            },
          },
          nextCursor: {
            type: 'string',
            nullable: true,
            example: '665f1a2b3c4d5e6f7a8b9c88',
          },
          hasMore: {
            type: 'boolean',
            example: true,
          },
        },
      },
      meta: {
        nullable: true,
        example: null,
      },
    },
  },
} as const;

export const messageSwaggerPaths = {
  '/api/groups/{groupId}/messages': {
    get: {
      tags: ['Messages'],
      summary: 'Get paginated message history for a group',
      description:
        'Protected endpoint accessible only to group members using cursor-based pagination.',
      security: [{ AuthorizationToken: [] }],
      parameters: [
        {
          in: 'path',
          name: 'groupId',
          required: true,
          schema: {
            type: 'string',
          },
          description: 'Group ID',
        },
        {
          in: 'query',
          name: 'cursor',
          required: false,
          schema: {
            type: 'string',
          },
          description: 'Optional message ID cursor to fetch older messages',
        },
        {
          in: 'query',
          name: 'limit',
          required: false,
          schema: {
            type: 'integer',
            minimum: 1,
            maximum: 100,
            default: 20,
          },
          description: 'Maximum number of messages to return (default 20)',
        },
      ],
      responses: {
        200: {
          description: 'Messages retrieved successfully',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/GetGroupMessagesSuccessResponse',
              },
            },
          },
        },
        400: {
          description: 'Invalid query parameters',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
        401: {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
        403: {
          description: 'Forbidden — requester is not a member of the group',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
      },
    },
  },
} as const;
