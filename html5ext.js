(function(Scratch) {
  'use strict';

  class HTML5Extension {
    getInfo() {
      return {
        id: 'html5ext',
        name: 'HTML5',
        blocks: [
          {
            opcode: 'createElement',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create element [TAG] with id [ID]',
            arguments: {
              TAG: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'div'
              },
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'myElement'
              }
            }
          },
          {
            opcode: 'setInnerHTML',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set innerHTML of [ID] to [CONTENT]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'myElement'
              },
              CONTENT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'Hello World!'
              }
            }
          },
          {
            opcode: 'setStyle',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set style [STYLE] of [ID] to [VALUE]',
            arguments: {
              STYLE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'color'
              },
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'myElement'
              },
              VALUE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'red'
              }
            }
          }
        ]
      };
    }

    createElement(args) {
      const el = document.createElement(args.TAG);
      el.id = args.ID;
      document.body.appendChild(el);
    }

    setInnerHTML(args) {
      const el = document.getElementById(args.ID);
      if (el) el.innerHTML = args.CONTENT;
    }

    setStyle(args) {
      const el = document.getElementById(args.ID);
      if (el) el.style[args.STYLE] = args.VALUE;
    }
  }

  Scratch.extensions.register(new HTML5Extension());
})(Scratch);
