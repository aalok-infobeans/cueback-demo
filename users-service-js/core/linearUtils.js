const moment = require('moment');

const generateIssueDesc = (bookOrderPayloadSchema) => {
  return {
    type: 'doc',
    content: [
      {
        type: 'heading',
        attrs: {
          level: 3,
          id: 'f03642fb-c033-455c-bcbb-9e2eb7f4e19f',
        },
        content: [
          {
            type: 'text',
            text: 'Purchase info',
          },
        ],
      },
      {
        type: 'bullet_list',
        content: [
          {
            type: 'list_item',
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: `Purchased on ${moment().format(
                      'dddd, MMMM D, YYYY [at] h:mm A'
                    )}`,
                  },
                ],
              },
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: `Code: ${bookOrderPayloadSchema.code}`,
                  },
                ],
              },
              {
                type: 'bullet_list',
                content: [
                  {
                    type: 'list_item',
                    content: [
                      {
                        type: 'paragraph',
                        content: [
                          {
                            type: 'text',
                            text: `BW: ${JSON.stringify(
                              bookOrderPayloadSchema.copies.bw,
                              null,
                              2
                            )}`,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    type: 'list_item',
                    content: [
                      {
                        type: 'paragraph',
                        content: [
                          {
                            type: 'text',
                            text: `COLOR: ${JSON.stringify(
                              bookOrderPayloadSchema.copies.color,
                              null,
                              2
                            )}`,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    type: 'list_item',
                    content: [
                      {
                        type: 'paragraph',
                        content: [
                          {
                            type: 'text',
                            text: `${bookOrderPayloadSchema.orderTotal} order total`,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: 'bullet_list',
        content: [
          ...(bookOrderPayloadSchema.recipient
            ? [
                {
                  type: 'list_item',
                  content: [
                    {
                      type: 'paragraph',
                      content: [
                        {
                          type: 'text',
                          text: 'Recipient: ',
                        },
                      ],
                    },

                    {
                      type: 'bullet_list',
                      content: [
                        {
                          type: 'list_item',
                          content: [
                            {
                              type: 'paragraph',
                              content: [
                                {
                                  type: 'text',
                                  text: `'${JSON.stringify(
                                    bookOrderPayloadSchema.recipient,
                                    null,
                                    2
                                  )}'`,
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ]
            : []),
          {
            type: 'list_item',
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Purchased by:',
                  },
                ],
              },
              {
                type: 'bullet_list',
                content: [
                  {
                    type: 'list_item',
                    content: [
                      {
                        type: 'paragraph',
                        content: [
                          {
                            type: 'text',
                            text: JSON.stringify(
                              bookOrderPayloadSchema.sender,
                              null,
                              2
                            ),
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: 'heading',
        attrs: {
          level: 3,
          id: 'e69239c1-a79f-4bfb-82b4-53403ed3dc02',
        },
        content: [
          {
            type: 'text',
            text: 'Calls',
          },
        ],
      },
      {
        type: 'todo_list',
        content: [
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Complimentary intro call',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Call 1',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Call 2',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Call 3',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Call 4',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: 'heading',
        attrs: {
          level: 3,
          id: 'a64905c9-a08c-47cc-b277-e70364fd5add',
        },
        content: [
          {
            type: 'text',
            text: 'Additional services',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'todo_list',
        content: [
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Proofreading',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'Enhancements',
                  },
                ],
              },
            ],
          },
          {
            type: 'todo_item',
            attrs: {
              done: false,
            },
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: 'External content upload',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: 'heading',
        attrs: {
          level: 1,
          id: 'ff71b188-b74f-4aef-95c4-ea9d1506d785',
        },
        content: [
          {
            type: 'text',
            text: 'Final print files',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: '[Link Pages]',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: '[Link Cover]',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: '[Link Bookmark]',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
      },
      {
        type: 'heading',
        attrs: {
          level: 2,
          id: '1153d526-87ed-42a1-92d5-03b67b3a949f',
        },
        content: [
          {
            type: 'text',
            text: 'Final Stats',
            marks: [
              {
                type: 'strong',
                attrs: {},
              },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Total number of pages:',
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Total number of images:',
          },
        ],
      },
      {
        type: 'paragraph',
      },
      {
        type: 'paragraph',
        content: [{ type: 'text', text: '[Last Email: — ]' }],
      },
      {
        type: 'paragraph',
        content: [{ type: 'text', text: '[Status: Needs Response]' }],
      },
      {
        type: 'paragraph',
        content: [{ type: 'text', text: '[Email Thread: — ]' }],
      },
    ],
  };
};

module.exports = {
  generateIssueDesc,
};
