import { useEffect, useRef, useState } from 'react';
import './EditorTabs.css';

/**
 * Tab strip of the IDE. Each tab is { id, title, language, dirty }.
 * Double-click a title to rename it. The + button adds a tab.
 */
export default function EditorTabs({ tabs, activeId, onSelect, onClose, onAdd, onRename }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (editingId !== null) inputRef.current?.select();
  }, [editingId]);

  const startRename = (tab) => {
    setEditingId(tab.id);
    setDraft(tab.title);
  };

  const finishRename = () => {
    const title = draft.trim();
    if (editingId !== null && title) onRename(editingId, title.slice(0, 150));
    setEditingId(null);
  };

  return (
    <div className="tabs" role="tablist" aria-label="Open scripts">
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <div key={tab.id} className={`tab tab--${tab.language}${active ? ' tab--active' : ''}`}>
            {editingId === tab.id ? (
              <input
                ref={inputRef}
                className="tab__input"
                value={draft}
                maxLength={150}
                aria-label="Script title"
                onChange={(e) => setDraft(e.target.value)}
                onBlur={finishRename}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') finishRename();
                  if (e.key === 'Escape') setEditingId(null);
                }}
              />
            ) : (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                className="tab__label"
                onClick={() => onSelect(tab.id)}
                onDoubleClick={() => startRename(tab)}
                title="Double-click to rename"
              >
                <span className="tab__dot" aria-hidden="true" />
                <span className="tab__title">{tab.title}</span>
                {tab.dirty && <span className="tab__dirty" title="Unsaved changes" aria-label="Unsaved changes" />}
              </button>
            )}
            <button
              type="button"
              className="tab__close"
              aria-label={`Close ${tab.title}`}
              onClick={() => onClose(tab.id)}
            >
              &times;
            </button>
          </div>
        );
      })}
      <button type="button" className="tabs__add" onClick={onAdd} aria-label="New tab" title="New tab">
        +
      </button>
    </div>
  );
}
