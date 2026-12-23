import { useEffect, useRef } from 'react'
import { EditorState, Prec } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { basicSetup } from 'codemirror'
import { python } from '@codemirror/lang-python'
import { oneDarkHighlightStyle } from '@codemirror/theme-one-dark'
import { syntaxHighlighting } from '@codemirror/language'

const theme = EditorView.theme({ '&': { background: '#050a18', color: '#e8effc', fontSize: '14px' }, '.cm-content': { fontFamily: 'ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace', caretColor: '#7df0c0', padding: '10px 0' }, '.cm-gutters': { background: '#050a18', color: '#7d8bab', border: 'none' }, '.cm-activeLine,.cm-activeLineGutter': { background: 'rgba(120,160,255,.06)' }, '&.cm-focused': { outline: 'none' }, '.cm-cursor': { borderLeftColor: '#7df0c0' }, '.cm-selectionBackground,&.cm-focused .cm-selectionBackground': { background: '#23407c !important' }, '.cm-tooltip': { background: '#0e1a38', border: '1px solid #33457a' } }, { dark: true })
/** Python editor. Escape then Tab leaves it, so keyboard users are never trapped. */
export function CodeEditor({ value, onChange, onRun, label }: { value: string; onChange: (s: string) => void; onRun: (advance: boolean) => void; label: string }) {
  const host = useRef<HTMLDivElement>(null), view = useRef<EditorView | null>(null), cb = useRef({ onChange, onRun }); cb.current = { onChange, onRun }
  useEffect(() => { const v = new EditorView({ parent: host.current!, state: EditorState.create({ doc: value, extensions: [Prec.highest(keymap.of([{ key: 'Shift-Enter', run: () => (cb.current.onRun(true), true) }, { key: 'Mod-Enter', run: () => (cb.current.onRun(false), true) }])), basicSetup, python(), theme, syntaxHighlighting(oneDarkHighlightStyle), EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': label }), EditorView.updateListener.of(u => { if (u.docChanged) cb.current.onChange(u.state.doc.toString()) })] }) }); view.current = v; return () => v.destroy() }, [])
  useEffect(() => { const v = view.current; if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } }) }, [value])
  return <div className="code" ref={host} />
}
