const { Mark, mergeAttributes } = require('@tiptap/core');

const Collaborative = Mark.create({
  name: 'collaborative',
  parseHTML: () => {
    return [
      {
        tag: 'span',
      },
    ];
  },
  addAttributes() {
    return {
      'data-authorId': {
        parseHTML: (element) => {
          const classList = [];
          // eslint-disable-next-line no-restricted-syntax
          for (const cls of element.classList.entries()) {
            const [key, value] = cls;
            if (value.includes('a_') || value.includes('anonymous'))
              classList.push(value);
          }
          return classList.length ? classList.join(' ') : null;
        },
      },
      title: {
        parseHTML: (element) => {
          return element.getAttribute('title') ?? null;
        },
      },
    };
  },
  renderHTML: ({ HTMLAttributes }) => {
    return ['span', mergeAttributes(HTMLAttributes)];
  },
});

module.exports = { Collaborative };
