import { useCallback, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Spinner } from '../common/Feedback';
import './CodeEditor.css';

const MONACO_LANGUAGE = { python: 'python', javascript: 'javascript', java: 'java' };

// Light "glass" editor theme. Colours match src/styles/tokens.css
function defineTheme(monaco) {
  monaco.editor.defineTheme('polyglot-glass', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'comment', foreground: '8a86b8', fontStyle: 'italic' },
      { token: 'keyword', foreground: '6d4dff' },
      { token: 'string', foreground: 'd9480f' },
      { token: 'number', foreground: '0a8fd6' },
      { token: 'type', foreground: '2f7bff' },
    ],
    colors: {
      'editor.background': '#fdfcff',
      'editor.foreground': '#1d1b3f',
      'editorLineNumber.foreground': '#a19ecf',
      'editorLineNumber.activeForeground': '#46447a',
      'editor.lineHighlightBackground': '#f1edff',
      'editor.selectionBackground': '#6d4dff33',
      'editorCursor.foreground': '#6d4dff',
      'editorIndentGuide.background1': '#e4dfff',
      'editorWidget.background': '#ffffff',
      'editorSuggestWidget.background': '#ffffff',
      'scrollbarSlider.background': '#6d4dff33',
    },
  });
}

/**
 * Monaco editor. Ctrl+Enter (or Cmd+Enter) calls onRun.
 * The editor keeps one model per language so highlighting switches when the tab language changes.
 */
export default function CodeEditor({ language, value, onChange, onRun, readOnly = false, height = '100%' }) {
  const onRunRef = useRef(onRun);
  onRunRef.current = onRun;
  const editorRef = useRef(null);

  const handleMount = useCallback((editor, monaco) => {
    editorRef.current = editor;
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      if (onRunRef.current) onRunRef.current();
    });
  }, []);

  // Focus the editor when the tab changes.
  useEffect(() => {
    editorRef.current?.focus();
  }, [language]);

  return (
    <div className="code-editor" style={{ height }}>
      <Editor
        height="100%"
        language={MONACO_LANGUAGE[language] || 'plaintext'}
        value={value}
        theme="polyglot-glass"
        beforeMount={defineTheme}
        onMount={handleMount}
        onChange={(next) => onChange && onChange(next ?? '')}
        loading={
          <div className="code-editor__loading">
            <Spinner label="Loading editor" />
            <span>Loading editor…</span>
          </div>
        }
        options={{
          readOnly,
          fontFamily: "'JetBrains Mono', Consolas, monospace",
          fontSize: 14,
          lineHeight: 22,
          fontLigatures: false,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          renderLineHighlight: 'line',
          padding: { top: 14, bottom: 14 },
          smoothScrolling: true,
          wordWrap: 'on',
          overviewRulerLanes: 0,
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
        }}
      />
    </div>
  );
}
