import { useMemo } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

/** Typeset mathematics. */
export function Tex({ children, block }: { children: string; block?: boolean }) { const h = useMemo(() => katex.renderToString(children, { throwOnError: false, displayMode: block, output: 'htmlAndMathml', trust: false }), [children, block]); return <span className={block ? 'tex block' : 'tex'} dangerouslySetInnerHTML={{ __html: h }} /> }
/** Markdown with $…$ and $$…$$ mathematics. Sanitised before it reaches the page. */
export function Md({ children }: { children: string }) {
  const h = useMemo(() => { const M: string[] = [], key = (b: string, d: boolean) => { M.push(katex.renderToString(b, { throwOnError: false, displayMode: d, output: 'htmlAndMathml', trust: false }).replace('class="katex-display"', 'class="katex-display" tabindex="0" role="group" aria-label="Equation"')); return `\u0001${M.length - 1}\u0002` }
    const t = children.replace(/\$\$([\s\S]+?)\$\$/g, (_, b) => key(b, true)).replace(/(?<![\\\w])\$([^$\n]+?)\$(?!\d)/g, (_, b) => key(b, false))
    return DOMPurify.sanitize(marked.parse(t, { async: false, gfm: true }) as string, { FORBID_TAGS: ['style', 'form', 'input', 'iframe'], ADD_ATTR: ['target'] }).replace(/\u0001(\d+)\u0002/g, (_, i) => M[+i]) }, [children])
  return <div className="md" dangerouslySetInnerHTML={{ __html: h }} />
}
