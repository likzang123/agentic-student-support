
import {
  useEffect,
  useRef,
  useState,
  isValidElement,
} from 'react'

import {
  Check,
  Copy,
} from 'lucide-react'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { Components } from 'react-markdown'
import type { ReactNode } from 'react'


interface MarkdownRendererProps {
  content: string
}


interface CodeBlockProps {
  code: string
  language?: string
}


interface CodeElementProps {
  className?: string
  children?: ReactNode
}


/**
 * Render a programming code block with
 * clipboard functionality.
 */
function CodeBlock({
  code,
  language = 'text',
}: CodeBlockProps) {

  const [copyStatus, setCopyStatus] =
    useState<'idle' | 'copied' | 'failed'>('idle')

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])


  async function handleCopy() {

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
    }

    try {

      await navigator.clipboard.writeText(code)

      setCopyStatus('copied')

    } catch {

      setCopyStatus('failed')
    }

    timeoutRef.current = setTimeout(() => {
      setCopyStatus('idle')
    }, 2000)
  }


  return (
    <div
      className="
        my-4 min-w-0 overflow-hidden
        rounded-xl border border-slate-700
        bg-slate-900
      "
    >

      {/* Code block header */}
      <div
        className="
          flex items-center justify-between
          gap-3 border-b border-slate-700
          bg-slate-800 px-4 py-2
        "
      >

        <span className="font-mono text-xs text-slate-300">
          {language}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="
            flex items-center gap-2
            rounded-md px-2 py-1
            text-xs text-slate-300
            transition-colors
            hover:bg-slate-700
            hover:text-white
          "
        >

          {copyStatus === 'copied' ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}

          <span aria-live="polite">
            {copyStatus === 'copied'
              ? 'Copied!'
              : copyStatus === 'failed'
                ? 'Copy failed'
                : 'Copy code'}
          </span>

        </button>

      </div>

      {/* Code content */}
      <pre
        className="
          overflow-x-auto p-4
          text-sm leading-relaxed
          text-slate-100
        "
        tabIndex={0}
        aria-label={`${language} code block`}
      >

        <code className="font-mono">
          {code}
        </code>

      </pre>

    </div>
  )
}


/**
 * Extract plain text from React children.
 */
function extractText(children: ReactNode): string {

  if (
    typeof children === 'string' ||
    typeof children === 'number' ||
    typeof children === 'bigint'
  ) {
    return String(children)
  }

  if (Array.isArray(children)) {
    return children.map(extractText).join('')
  }

  if (isValidElement<CodeElementProps>(children)) {
    return extractText(children.props.children)
  }

  return ''
}


/**
 * Custom Markdown component styling.
 */
const markdownComponents: Components = {

  h1: ({ children }) => (
    <h2
      className="
        mb-3 mt-5 text-xl font-bold
        text-text-primary
      "
    >
      {children}
    </h2>
  ),

  h2: ({ children }) => (
    <h3
      className="
        mb-3 mt-5 text-lg font-semibold
        text-text-primary
      "
    >
      {children}
    </h3>
  ),

  h3: ({ children }) => (
    <h4
      className="
        mb-2 mt-4 text-base font-semibold
        text-text-primary
      "
    >
      {children}
    </h4>
  ),

  h4: ({ children }) => (
    <h5 className="mb-2 mt-4 font-semibold text-text-primary">
      {children}
    </h5>
  ),

  h5: ({ children }) => (
    <h6 className="mb-2 mt-3 font-semibold text-text-primary">
      {children}
    </h6>
  ),

  h6: ({ children }) => (
    <h6 className="mb-2 mt-3 text-sm font-semibold">
      {children}
    </h6>
  ),

  p: ({ children }) => (
    <p className="my-3 wrap-break-word leading-7">
      {children}
    </p>
  ),

  ul: ({ children }) => (
    <ul
      className="
        my-3 list-disc space-y-1
        pl-6 leading-7
      "
    >
      {children}
    </ul>
  ),

  ol: ({ children, start }) => (
    <ol
      start={start}
      className="
        my-3 list-decimal space-y-1
        pl-6 leading-7
      "
    >
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="pl-1">
      {children}
    </li>
  ),

  strong: ({ children }) => (
    <strong className="font-semibold text-text-primary">
      {children}
    </strong>
  ),

  em: ({ children }) => (
    <em className="italic">
      {children}
    </em>
  ),

  blockquote: ({ children }) => (
    <blockquote
      className="
        my-4 rounded-r-lg
        border-l-4 border-brand-primary
        bg-brand-light px-4 py-2
        text-text-secondary
      "
    >
      {children}
    </blockquote>
  ),

  hr: () => (
    <hr className="my-5 border-app-border" />
  ),

  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        wrap-break-word font-medium
        text-brand-primary
        underline underline-offset-2
        hover:text-brand-hover
      "
    >
      {children}
    </a>
  ),

  // Prevent automatic loading of remote images.
  img: ({ alt }) => (
    <span className="italic text-text-muted">
      [Image: {alt || 'Image omitted'}]
    </span>
  ),

  // Inline code rendering.
  code: ({ children, className }) => (
    <code
      className={`
        wrap-break-word rounded
        bg-slate-100 px-1.5 py-0.5
        font-mono text-sm
        text-brand-navy
        ${className ?? ''}
      `}
    >
      {children}
    </code>
  ),

  // Fenced and indented code block rendering.
  pre: ({ children }) => {

    let language = 'text'

    if (isValidElement<CodeElementProps>(children)) {

      const className =
        children.props.className ?? ''

      const languageMatch =
        /(?:^|\s)language-([^\s]+)/.exec(className)

      if (languageMatch?.[1]) {
        language = languageMatch[1]
      }
    }

    const code = extractText(children)
      .replace(/\n$/, '')

    return (
      <CodeBlock
        code={code}
        language={language}
      />
    )
  },

  table: ({ children }) => (
    <div
      className="
        my-4 max-w-full overflow-x-auto
        rounded-lg border border-app-border
      "
      tabIndex={0}
      role="region"
      aria-label="Scrollable response table"
    >

      <table
        className="
          w-full border-collapse
          text-left text-sm
        "
      >
        {children}
      </table>

    </div>
  ),

  thead: ({ children }) => (
    <thead className="bg-slate-100">
      {children}
    </thead>
  ),

  tbody: ({ children }) => (
    <tbody>
      {children}
    </tbody>
  ),

  th: ({ children }) => (
    <th
      scope="col"
      className="
        border-b border-app-border
        px-4 py-3 font-semibold
        text-text-primary
      "
    >
      {children}
    </th>
  ),

  td: ({ children }) => (
    <td
      className="
        border-b border-app-border
        px-4 py-3 align-top
        text-text-secondary
      "
    >
      {children}
    </td>
  ),

  tr: ({ children }) => (
    <tr>
      {children}
    </tr>
  ),
}


/**
 * Render formatted AI-generated responses.
 */
export function MarkdownRenderer({
  content,
}: MarkdownRendererProps) {

  return (
    <div
      className="
        min-w-0 wrap-break-word
        text-sm leading-relaxed
        text-text-primary
        sm:text-base
      "
    >

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={markdownComponents}
        skipHtml
      >
        {content}
      </ReactMarkdown>

    </div>
  )
}


export default MarkdownRenderer
