import React, { forwardRef } from 'react';
import ReactAce from 'react-ace';

// Drop-in replacement for react-ace's AceEditor with accessibility defaults:
// - 16px text (react-ace defaults to 12px = 9pt, below the 12pt minimum).
// - Removes role="textbox" that Ace puts on its hidden <textarea>; a textarea already has that role,
//   so the attribute is redundant and fails HTML validation. Ace sets it only once, when the editor is created.
// Every prop and ref is passed through, so callers behave exactly as with react-ace.
const AceEditor = forwardRef(({ fontSize = 16, onLoad, ...props }, ref) => {
  const handleLoad = (editor) => {
    const input = editor && editor.textInput && editor.textInput.getElement();
    if (input && input.tagName === 'TEXTAREA') input.removeAttribute('role');
    if (onLoad) onLoad(editor);
  };
  return <ReactAce ref={ref} fontSize={fontSize} onLoad={handleLoad} {...props} />;
});

AceEditor.displayName = 'AceEditor';

export default AceEditor;
