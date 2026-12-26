# CARE AI Widgets — Frontend Plugin

A [CARE](https://github.com/ohcnetwork/care_fe) frontend plugin that adds **AI-powered clinical widgets** to the encounter overview. Clinicians build prompt-driven widgets that call an AI backend and show structured results — summaries with sources, ranked lists, scores, alerts and rich markdown — directly inside the patient chart.

Widgets never run on their own. Each one generates output only when someone clicks **Run**, so every result can be checked against the chart before it is relied on.

---

## ✨ Features

| Widget type       | What it shows                                                         |
| ----------------- | --------------------------------------------------------------------- |
| **Cited summary** | A short encounter brief with the tools it drew on as citations        |
| **Ranked list**   | Items ranked by score and label, each with a "Why?" explanation       |
| **Score**         | A single clinical score with severity and a component breakdown       |
| **Alerts**        | Several alerts with HIGH / MEDIUM / LOW severity and a recommendation |
| **Markdown**      | Structured sections with warning and info callouts                    |

- **Template gallery** — ready-made widgets: Encounter brief, Differential diagnosis, Care plan, BMI calculator, Drug-drug interactions, Discharge summary, Handover (SBAR), MEWS score and Clinical alerts. Decision-support templates are marked "Review before enabling".
- **Custom widgets** — your own name, prompt and output type.
- **On / Off per widget** — only enabled widgets appear on the encounter overview.
- **Per-user storage** — widgets are saved in `localStorage`, scoped to the signed-in user.
- **Copy to clipboard** — plain-text export of any result.

## 🖼️ Screenshots

**My widgets** — turn widgets on or off, edit them or delete them.

![My widgets](docs/screenshots/my-widgets.png)

**Templates** — start from a ready-made widget. Decision-support templates are marked "Review before enabling".

![Templates](docs/screenshots/templates.png)

**Editor** — set the name, type and prompt.

![Editor](docs/screenshots/editor.png)

**Encounter overview** — enabled widgets sit at the top of the overview, each with a Run / Rerun button. The results shown here are sample output.

![Encounter overview](docs/screenshots/encounter-overview.png)

## 🚀 Setup

### 1. Requirements

- A running [CARE frontend](https://github.com/ohcnetwork/care_fe) (3.1 or later) and CARE backend.
- The [**CARE AI Widgets backend**](https://github.com/ohcnetwork/care_ai_be) plugin installed on your CARE server and connected to Medispeak. It provides the `/api/care_ai_widgets/encounter/{encounterId}/ask/` endpoint that generates every widget result, using the AI model set in [Medispeak](https://github.com/medispeak/backend). Without it, widgets load but cannot produce output.
- Node.js 22.9 or later, to build or develop this plugin.

### 2. Add the plugin to CARE

Open **Admin → Apps** in CARE. Use one of these:

**From the App Store** — if your deployment has an App Store configured, open the **Available apps** tab, find **CARE AI Widgets** and click **Install**.

**Manually** — click **Manual setup** and fill in:

| Field     | Value             |
| --------- | ----------------- |
| Slug      | `care-ai-widgets` |
| Meta JSON | see below         |

```json
{
  "url": "https://care-3-1.care-ai-widgets-fe.pages.dev/assets/remoteEntry.js",
  "name": "care_ai_widgets_fe",
  "plug": "care_ai_widgets_fe"
}
```

Save. The plugin is loaded the next time the page is refreshed.

Instead of the Admin page, you can also set the `REACT_ENABLED_APPS` environment variable in `care_fe`, for example in `.env.local`:

```env
REACT_ENABLED_APPS=ohcnetwork/care_ai_widgets_fe@care-3-1.care-ai-widgets-fe.pages.dev/assets/remoteEntry.js
```

### 3. Develop locally

```bash
git clone https://github.com/ohcnetwork/care_ai_widgets_fe.git
cd care_ai_widgets_fe
npm install

# Build in watch mode and serve the plugin on http://localhost:10121
npm start
```

Point CARE at the local build. Use the same steps as above, with this URL:

```
http://localhost:10121/assets/remoteEntry.js
```

or, with the environment variable:

```env
REACT_ENABLED_APPS=ohcnetwork/care_ai_widgets_fe@localhost:10121/assets/remoteEntry.js
```

Restart the `care_fe` dev server after changing the environment variable.

## 📖 How to use

### Create a widget

1. Open the user menu and click **AI Widgets** (✨). The page is at `/facility/:facilityId/users/:user/ai-widgets`.
2. Open the **Templates** tab and click **Add** on a template, or click **New widget** to start from nothing.
3. In the editor, set:
   - **Name** — the title shown on the encounter overview.
   - **Widget type** — the shape of the result (cited summary, ranked list, score, alerts or markdown).
   - **Prompt** — what the AI should produce. Be specific about what to include and how to score or rank it.
4. Click **Save widget**.

Use the filter pills (**Summaries**, **Decision support**, **Scores**) and the search box to narrow either tab.

### Turn widgets on or off

On the **My widgets** tab, use the switch on each card. A message confirms the change. Only widgets that are **On** appear on encounters.

Use **Edit** to change a widget, or the **⋯** menu to delete it.

### Run a widget on an encounter

1. Open any encounter and go to the **Updates** (overview) tab.
2. Enabled widgets appear near the top, each as a collapsible card marked **AI**.
3. Click **Run**. The card shows "Thinking…", then the result, the time taken and the number of tool calls.
4. Click **Rerun** to generate it again, **Copy** to copy the result as plain text, or the card title to collapse it.

> [!NOTE]
> Decision-support widgets (differential diagnosis, drug interactions, clinical alerts) are suggestions. A clinician must check them against the chart. Test a new prompt on a few encounters before you rely on it.

## 🏗️ Architecture

```
src/
├── components/
│   ├── PluginScope.tsx         # Wraps every tree so the scoped plugin CSS applies
│   ├── EncounterWidgets.tsx    # EncounterOverviewTop extension (enabled widgets)
│   ├── AIWidgets/
│   │   ├── api.ts              # API endpoint definition
│   │   ├── types.ts            # Shared TypeScript types
│   │   ├── schemas.ts          # JSON response schema per widget type
│   │   ├── templates.ts        # Built-in widget templates
│   │   ├── store.ts            # Jotai atoms (per-user localStorage)
│   │   ├── summarize.ts        # Result → plain-text converters
│   │   ├── WidgetRunner.tsx    # Runs one widget and renders the result
│   │   ├── WidgetSlot.tsx      # Renders all enabled widgets for an encounter
│   │   ├── SettingsPage.tsx    # Widget management UI
│   │   ├── EditorDialog.tsx    # Create / edit dialog
│   │   └── renderers/          # One renderer per widget type
│   └── ui/                     # UI primitives styled to match care_fe
├── pages/
│   ├── WidgetList.tsx          # /users/:user/ai-widgets
│   └── WidgetEditor.tsx        # /users/:user/ai-widgets/:id
├── manifest.tsx                # Plugin manifest (routes, nav items, extensions)
└── index.css                   # Scoped Tailwind setup
care.json                       # App Store listing
```

### Styling

The plugin's Tailwind CSS is scoped to the `care_ai_widgets_fe-container` class, so it cannot leak into CARE. Wrap anything new, including portals, in `PluginScope`. Colours come from CARE's own theme variables (`--background`, `--primary`, `--border` and so on), so the widgets follow its light and dark themes.

## 🔌 Plugin integration

Registered through `manifest.tsx`:

- **Routes** — `/facility/:facilityId/users/:user/ai-widgets` (list) and `.../ai-widgets/:id` (editor)
- **Components** — `EncounterOverviewTop` shows the enabled widgets on the encounter overview
- **User nav** — an "AI Widgets" link (✨) in the user menu

## 🧰 Available scripts

| Script                 | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm start`            | Build in watch mode and serve the plugin on port 10121 |
| `npm run build`        | Production build                                       |
| `npm run lint`         | Run ESLint                                             |
| `npm run lint-fix`     | Auto-fix lint issues                                   |
| `npm run format`       | Format with Prettier                                   |
| `npm run sort-locales` | Sort the locale JSON keys                              |

## 📦 Publishing

[care.json](care.json) is the App Store listing: name, description, icon, categories and the URL of the built `remoteEntry.js`. The icon is `public/assets/icon.svg`.
