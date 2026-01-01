# #CivicReportCard

A platform to track and compare the performance of world leaders and countries.

## Iteration 1: Local Foundation

This version focuses on the local setup, UI foundation (Tailwind + shadcn/ui), and routing structure.

### Prerequisites

- Node.js 18+
- npm

### Installation

1.  Navigate to the project directory:
    ```bash
    cd civic-report-card
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Checklist

- [ ] **Home Page**: Loads at `/` with "Start Comparing" button.
- [ ] **Comparisons**: Navigate to `/compare`.
- [ ] **Example Country**: Go to `/country/example` (or click via Home).
- [ ] **Example Leader**: Go to `/leader/example` (or click via Home).
- [ ] **Settings**: `/settings`.
- [ ] **Methodology**: `/methodology`.
- [ ] **Dark Mode**: Check that the UI defaults to dark mode (refresh to verify it persists/activates).

### Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Backend SDK**: Supabase JS (installed for future use)
- **Deployment**: Vercel CLI (installed for future use)

### Notes

- Data fetching is currently mocked or placeholder.
- Supabase and Vercel are installed as dependencies but not yet fully configured with credentials (env vars).
