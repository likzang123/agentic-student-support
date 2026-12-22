
import {
  BookOpen,
  ChevronDown,
  FileText,
} from 'lucide-react'

import AgentBadge from './AgentBadge'

import type {
  AgentResult,
  SourceReference,
} from '../../types/chat'


interface SourceReferencesProps {
  agentResults: AgentResult[]
}


/**
 * Return a non-empty metadata string.
 */
function getMetadataText(
  value: unknown
): string | undefined {

  if (typeof value !== 'string') {
    return undefined
  }

  const text = value.trim()

  return text || undefined
}


/**
 * Extract a filename without exposing
 * the original directory path.
 */
function getFilename(
  value: unknown
): string | undefined {

  const filename = getMetadataText(value)

  if (!filename) {
    return undefined
  }

  return filename
    .split(/[\\/]/)
    .pop() || undefined
}


/**
 * Format a page number safely.
 */
function getPageNumber(
  source: SourceReference
): string | undefined {

  const page: unknown =
    source.page_number ?? source.page

  if (
    typeof page === 'number' &&
    Number.isFinite(page) &&
    page >= 0
  ) {
    return String(page)
  }

  if (typeof page === 'string') {

    const trimmedPage = page.trim()

    return trimmedPage || undefined
  }

  return undefined
}


/**
 * Display an individual source reference.
 */
function SourceCard({
  source,
  index,
}: {
  source: SourceReference
  index: number
}) {

  const title = getMetadataText(
    source.title
  )

  const filename = getFilename(
    source.filename
  )

  const page = getPageNumber(source)

  const sourceId =
    typeof source.source_id === 'number' &&
    Number.isFinite(source.source_id)
      ? source.source_id
      : undefined

  const displayTitle =
    title ||
    filename ||
    `Source ${sourceId ?? index + 1}`

  return (
    <div
      className="
        flex min-w-0 items-start gap-3
        rounded-lg border border-app-border
        bg-app-surface p-3
      "
    >

      {/* Source icon */}
      <div
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center
          rounded-lg bg-brand-light
          text-brand-primary
        "
      >
        <FileText
          size={18}
          aria-hidden="true"
        />
      </div>

      {/* Source information */}
      <div className="min-w-0 flex-1">

        <p
          className="
            wrap-break-word text-sm
            font-medium text-text-primary
          "
        >
          {displayTitle}
        </p>

        {title && filename &&
          title !== filename && (

          <p
            className="
              mt-1 wrap-break-word
              text-xs text-text-muted
            "
          >
            {filename}
          </p>

        )}

        {!title && !filename && (

          <p
            className="
              mt-1 text-xs
              text-text-muted
            "
          >
            Document name unavailable
          </p>

        )}

        {/* Reference metadata */}
        <div
          className="
            mt-2 flex flex-wrap
            items-center gap-2
          "
        >

          {sourceId !== undefined && (

            <span
              className="
                rounded-md bg-slate-100
                px-2 py-1 text-xs
                text-text-secondary
              "
            >
              Reference {sourceId}
            </span>

          )}

          {page !== undefined ? (

            <span
              className="
                rounded-md bg-slate-100
                px-2 py-1 text-xs
                text-text-secondary
              "
            >
              Page {page}
            </span>

          ) : (

            <span
              className="
                text-xs text-text-muted
              "
            >
              Page unavailable
            </span>

          )}

        </div>

      </div>

    </div>
  )
}


/**
 * Display source references grouped by
 * delegated agent task.
 */
export function SourceReferences({
  agentResults,
}: SourceReferencesProps) {

  const sourceGroups = agentResults
    .map((result, taskIndex) => ({
      result,
      taskIndex,
    }))
    .filter(
      ({ result }) =>
        Array.isArray(result.sources) &&
        result.sources.length > 0
    )

  const totalSources = sourceGroups.reduce(
    (total, { result }) =>
      total + result.sources.length,
    0
  )

  // Do not display an empty source section.
  if (totalSources === 0) {
    return null
  }

  return (
    <details
      className="
        group mt-5 border-t
        border-app-border pt-4
      "
    >

      {/* Expandable section header */}
      <summary
        className="
          flex cursor-pointer list-none
          items-center justify-between
          gap-3 rounded-lg
          px-2 py-2
          transition-colors
          hover:bg-slate-50
          [&::-webkit-details-marker]:hidden
        "
      >

        <span
          className="
            flex min-w-0
            items-center gap-2
          "
        >

          <BookOpen
            size={18}
            className="
              shrink-0 text-brand-primary
            "
            aria-hidden="true"
          />

          <span
            className="
              text-sm font-semibold
              text-text-primary
            "
          >
            Source references ({totalSources})
          </span>

        </span>

        <ChevronDown
          size={18}
          className="
            shrink-0 text-text-muted
            transition-transform
            group-open:rotate-180
            motion-reduce:transition-none
          "
          aria-hidden="true"
        />

      </summary>

      {/* Source groups */}
      <div className="mt-3 space-y-4">

        {sourceGroups.map(
          ({ result, taskIndex }) => (

            <section
              key={`${result.agent}-${taskIndex}`}
              className="space-y-3"
            >

              {/* Agent identification */}
              <div
                className="
                  flex flex-wrap
                  items-center gap-2
                "
              >

                <AgentBadge
                  agent={result.agent}
                />

                {agentResults.length > 1 && (

                  <span
                    className="
                      text-xs text-text-muted
                    "
                  >
                    Task {taskIndex + 1}
                  </span>

                )}

              </div>

              {/* Delegated task description */}
              {result.task && (

                <p
                  className="
                    wrap-break-word text-xs
                    leading-relaxed
                    text-text-secondary
                  "
                >
                  {result.task}
                </p>

              )}

              {/* Source cards */}
              <div className="space-y-2">

                {result.sources.map(
                  (source, sourceIndex) => (

                    <SourceCard
                      key={
                        `${taskIndex}-${sourceIndex}`
                      }
                      source={source}
                      index={sourceIndex}
                    />

                  )
                )}

              </div>

            </section>

          )
        )}

        {/* Source transparency notice */}
        <p
          className="
            text-xs leading-relaxed
            text-text-muted
          "
        >
          These references were returned by
          the specialised agents. Their
          presence does not guarantee that
          every statement in the response
          is supported by the source material.
        </p>

      </div>

    </details>
  )
}


export default SourceReferences
