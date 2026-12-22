
import {
  Brain,
  Info,
  ShieldCheck,
  Save,
} from 'lucide-react'

import Card from '../components/common/Card'
import Button from '../components/common/Button'

export default function PreferencesPage() {
  return (
    <section className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">

      {/* Page introduction */}

      <div>
        <h2 className="text-2xl font-bold text-text-primary">
          My Preferences
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          Manage how the AI assistant personalises
          your learning experience.
        </p>
      </div>

      {/* Integration notice */}

      <div
        role="status"
        className="flex items-start gap-3 rounded-card border border-blue-200 bg-brand-light p-4"
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />

        <p className="text-sm leading-relaxed text-blue-900">
          Preference management will be enabled
          when the Memory Agent is connected
          to the frontend.
        </p>
      </div>

      {/* Learning preferences */}

      <Card>

        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-agent-memory-light p-3">
            <Brain className="h-6 w-6 text-agent-memory" />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              Learning Preferences
            </h3>

            <p className="text-sm text-text-muted">
              Customise your learning experience.
            </p>
          </div>

        </div>

        <fieldset disabled className="space-y-5">

          <div>
            <label
              htmlFor="response-style"
              className="mb-2 block text-sm font-medium"
            >
              Response Style
            </label>

            <select
              id="response-style"
              defaultValue="balanced"
              className="w-full rounded-button border border-app-border bg-slate-50 p-3 text-sm"
            >
              <option value="concise">Concise</option>
              <option value="balanced">Balanced</option>
              <option value="detailed">Detailed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="explanation-level"
              className="mb-2 block text-sm font-medium"
            >
              Explanation Level
            </label>

            <select
              id="explanation-level"
              defaultValue="intermediate"
              className="w-full rounded-button border border-app-border bg-slate-50 p-3 text-sm"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">
                Intermediate
              </option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="preferred-language"
              className="mb-2 block text-sm font-medium"
            >
              Preferred Language
            </label>

            <select
              id="preferred-language"
              defaultValue="english"
              className="w-full rounded-button border border-app-border bg-slate-50 p-3 text-sm"
            >
              <option value="english">English</option>
              <option value="malay">Malay</option>
              <option value="chinese">Chinese</option>
            </select>
          </div>

          <Button disabled>
            <Save className="h-4 w-4" />
            Save Preferences
          </Button>

        </fieldset>

      </Card>

      {/* Memory and privacy */}

      <Card>

        <div className="flex items-start gap-4">

          <div className="rounded-xl bg-green-50 p-3">
            <ShieldCheck className="h-6 w-6 text-status-success" />
          </div>

          <div>
            <h3 className="font-semibold">
              Memory and Privacy
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              The planned memory management interface
              will allow users to review, update and
              remove stored learning preferences.
            </p>
          </div>

        </div>

      </Card>

    </section>
  )
}
