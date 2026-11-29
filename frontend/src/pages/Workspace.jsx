import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CodeEditor from '../components/editor/CodeEditor';
import EditorTabs from '../components/editor/EditorTabs';
import OutputConsole from '../components/console/OutputConsole';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { Spinner } from '../components/common/Feedback';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../hooks/useToast';
import { usePageTitle } from '../hooks/usePageTitle';
import { runCode } from '../services/executionApi';
import { SAMPLES, STARTER_SAMPLE_IDS, sampleById } from '../data/samples';
import { LANGUAGES } from '../utils/format';
import '../styles/workspace.css';

let tabCounter = 0;
function newId() {
  tabCounter += 1;
  return `t${Date.now().toString(36)}${tabCounter}`;
}

function tabFromSample(sample) {
  return {
    id: newId(),
    title: sample.title,
    language: sample.language,
    code: sample.code,
    dirty: false,
  };
}

function blankTab() {
  return { id: newId(), title: 'Untitled', language: 'python', code: '', dirty: false };
}

function starterTabs() {
  return STARTER_SAMPLE_IDS.map((id) => sampleById(id)).filter(Boolean).map(tabFromSample);
}

// Saved tabs from an older session might be damaged, so check every field before trusting them.
function sanitizeTabs(value) {
  if (!Array.isArray(value)) return null;
  const clean = value
    .filter((t) => t && typeof t === 'object' && typeof t.id === 'string')
    .map((t) => ({
      id: t.id,
      title: typeof t.title === 'string' && t.title.trim() ? t.title.slice(0, 150) : 'Untitled',
      language: LANGUAGES.some((l) => l.id === t.language) ? t.language : 'python',
      code: typeof t.code === 'string' ? t.code : '',
      dirty: Boolean(t.dirty),
    }));
  return clean.length > 0 ? clean : null;
}

function describeRequestError(error) {
  const fields = error?.fieldErrors ? Object.values(error.fieldErrors) : [];
  const detail = fields.length > 0 ? `\n${fields.join('\n')}` : '';
  return `${error?.message || 'The request failed.'}${detail}`;
}

export default function Workspace() {
  usePageTitle('Workspace');
  const { push } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [storedTabs, setStoredTabs] = useLocalStorage('pm.workspace.tabs', null);
  const [tabs, setTabsState] = useState(() => sanitizeTabs(storedTabs) || starterTabs());
  const [activeId, setActiveId] = useLocalStorage('pm.workspace.active', null);
  const [split, setSplit] = useLocalStorage('pm.workspace.split', 55);

  const [results, setResults] = useState({});
  const [runningId, setRunningId] = useState(null);
  const [closeCandidate, setCloseCandidate] = useState(null);

  const gridRef = useRef(null);
  const dragging = useRef(false);
  const handledParams = useRef('');

  // Keep the stored copy in sync with the tabs on screen.
  const setTabs = useCallback(
    (updater) => {
      setTabsState((current) => {
        const next = typeof updater === 'function' ? updater(current) : updater;
        return next;
      });
    },
    [],
  );

  useEffect(() => {
    setStoredTabs(tabs);
  }, [tabs, setStoredTabs]);

  const activeTab = useMemo(
    () => tabs.find((t) => t.id === activeId) || tabs[0] || null,
    [tabs, activeId],
  );

  // Make sure activeId always points at a real tab.
  useEffect(() => {
    if (activeTab && activeTab.id !== activeId) setActiveId(activeTab.id);
  }, [activeTab, activeId, setActiveId]);

  const updateTab = useCallback(
    (id, patch) => {
      setTabs((current) => current.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    },
    [setTabs],
  );

  const addTab = useCallback(
    (tab) => {
      const created = tab || blankTab();
      setTabs((current) => [...current, created]);
      setActiveId(created.id);
    },
    [setTabs, setActiveId],
  );

  // Open a sample (?sample=ID) sent from another page.
  useEffect(() => {
    const sampleParam = searchParams.get('sample');
    if (!sampleParam || handledParams.current === sampleParam) return;
    handledParams.current = sampleParam;
    const sample = sampleById(sampleParam);
    if (sample) addTab(tabFromSample(sample));
    else push({ type: 'warning', message: 'That sample does not exist.' });
    setSearchParams({}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const run = useCallback(async () => {
    if (!activeTab || runningId) return;
    const tab = activeTab;
    if (tab.language === 'java') {
      push({
        type: 'warning',
        message: 'Java tabs are highlight-only. Run Python or JavaScript, or use Java in the Spring Boot backend.',
      });
      return;
    }
    if (!tab.code || !tab.code.trim()) {
      push({ type: 'warning', message: 'Write some code before running.' });
      return;
    }

    setRunningId(tab.id);
    try {
      const response = await runCode({ language: tab.language, code: tab.code });
      setResults((prev) => ({ ...prev, [tab.id]: { result: response, requestError: null } }));
    } catch (error) {
      setResults((prev) => ({ ...prev, [tab.id]: { result: null, requestError: describeRequestError(error) } }));
    } finally {
      setRunningId(null);
    }
  }, [activeTab, runningId, push]);

  const closeTab = useCallback(
    (id) => {
      setTabs((current) => {
        const remaining = current.filter((t) => t.id !== id);
        if (remaining.length === 0) {
          const fresh = blankTab();
          setActiveId(fresh.id);
          return [fresh];
        }
        if (id === activeId) setActiveId(remaining[Math.max(0, current.findIndex((t) => t.id === id) - 1)].id);
        return remaining;
      });
      setResults((prev) => {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      });
      setCloseCandidate(null);
    },
    [activeId, setActiveId, setTabs],
  );

  const requestClose = (id) => {
    const tab = tabs.find((t) => t.id === id);
    if (tab?.dirty) setCloseCandidate(tab);
    else closeTab(id);
  };

  // Splitter: drag with the mouse or use the arrow keys.
  const onPointerDown = (event) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!dragging.current || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const pct = ((event.clientX - rect.left) / rect.width) * 100;
    setSplit(Math.round(Math.min(75, Math.max(25, pct))));
  };
  const onPointerUp = (event) => {
    dragging.current = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };
  const onSplitKey = (event) => {
    if (event.key === 'ArrowLeft') setSplit((v) => Math.max(25, v - 3));
    if (event.key === 'ArrowRight') setSplit((v) => Math.min(75, v + 3));
  };

  if (!activeTab) return null;

  const entry = results[activeTab.id] || { result: null, requestError: null };
  const isRunning = runningId === activeTab.id;
  const executable = activeTab.language !== 'java';

  return (
    <div className="ws">
      <EditorTabs
        tabs={tabs}
        activeId={activeTab.id}
        onSelect={setActiveId}
        onClose={requestClose}
        onAdd={() => addTab()}
        onRename={(id, title) => updateTab(id, { title, dirty: false })}
      />

      <div className="ws__toolbar">
        <div className="ws__tools">
          <label className="ws__tool">
            <span className="visually-hidden">Language</span>
            <select
              className="select ws__select"
              value={activeTab.language}
              onChange={(e) => updateTab(activeTab.id, { language: e.target.value, dirty: false })}
              aria-label="Language"
            >
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                  {l.executable ? '' : ' (highlight only)'}
                </option>
              ))}
            </select>
          </label>

          <label className="ws__tool">
            <span className="visually-hidden">Open a sample</span>
            <select
              className="select ws__select"
              value=""
              onChange={(e) => {
                const sample = sampleById(e.target.value);
                if (sample) addTab(tabFromSample(sample));
              }}
              aria-label="Open a sample"
            >
              <option value="">Open a sample…</option>
              {LANGUAGES.map((l) => (
                <optgroup key={l.id} label={l.label}>
                  {SAMPLES.filter((s) => s.language === l.id).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>

        <div className="ws__actions">
          <button type="button" className="btn btn--primary ws__run" onClick={run} disabled={isRunning || !executable}>
            {isRunning ? (
              <>
                <Spinner label="Running" /> Running…
              </>
            ) : (
              <>Run</>
            )}
          </button>
        </div>
      </div>

      <div className="ws__grid" ref={gridRef} style={{ '--split': `${split}%` }}>
        <div className="ws__editor">
          <CodeEditor
            language={activeTab.language}
            value={activeTab.code}
            onChange={(code) => {
              if (code !== activeTab.code) updateTab(activeTab.id, { code, dirty: false });
            }}
            onRun={run}
          />
        </div>

        <div
          className="ws__splitter"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize editor and console"
          aria-valuenow={split}
          aria-valuemin={25}
          aria-valuemax={75}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onKeyDown={onSplitKey}
        />

        <div className="ws__console">
          <OutputConsole
            result={entry.result}
            running={isRunning}
            requestError={entry.requestError}
            onClear={() => setResults((prev) => ({ ...prev, [activeTab.id]: { result: null, requestError: null } }))}
          />
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(closeCandidate)}
        title="Close without saving?"
        message={`"${closeCandidate?.title || ''}" has changes that are not saved. They will be lost if you close this tab.`}
        confirmLabel="Close tab"
        onCancel={() => setCloseCandidate(null)}
        onConfirm={() => closeTab(closeCandidate.id)}
      />
    </div>
  );
}
