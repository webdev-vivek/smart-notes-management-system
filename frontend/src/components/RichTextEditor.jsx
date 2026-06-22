import ReactQuill, { Quill } from 'react-quill';

const icons = Quill.import('ui/icons');
icons.undo = 'undo';
icons.redo = 'redo';

function undoChange() {
  this.quill.history.undo();
}

function redoChange() {
  this.quill.history.redo();
}

const modules = {
  toolbar: {
    container: [
      ['undo' , 'redo'],
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ color: [] }],
      ['link', 'image', 'code-block'],
      ['clean']
    ],
    handlers: { undo: undoChange , redo: redoChange }
  },
  history: { delay: 500, maxStack: 100, userOnly: true }
};

const formats = ['header', 'bold', 'italic', 'underline', 'list', 'bullet', 'color', 'link', 'image', 'code-block'];

export default function RichTextEditor({ value, onChange }) {
  return (
    <div className="overflow-hidden rounded-lg">
      <ReactQuill formats={formats} modules={modules} onChange={onChange} placeholder="Capture the idea while it is still warm..." theme="snow" value={value} />
    </div>
  );
}
