const { Mark, mergeAttributes } = require('@tiptap/core');

const Collaborative = Mark.create({
  name: 'collaborative',
  parseHTML: () => {
    return [
      {
        tag: '*',
        getAttrs: (node) => {
          const className = node.getAttribute('class');

          if (typeof className === 'string') {
            if (className.includes('anonymous') || className.includes('a_')) {
              return null;
            }
          }

          return false;
        },
      },
    ];
  },
  addAttributes() {
    return {
      'data-authorId': {
        parseHTML: (element) => {
          const classValue = element.attributes.class;
          if (
            classValue &&
            (classValue === 'anonymous' || classValue.startsWith('a_'))
          ) {
            return classValue;
          }
          return null;
        },
      },
    };
  },
  renderHTML: ({ HTMLAttributes }) => {
    return [this.tag, mergeAttributes(HTMLAttributes)];
  },
});

module.exports = Collaborative;
