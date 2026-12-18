# SOT — Kopi-In Inventory Workspace
**Status:** Baseline v0.1 · **Scope:** Front-end prototype only · **Language:** Indonesian

## 1. Product definition
Build a modern, responsive SaaS-style web interface for managing stock items and physical inventory at Cafe Kopi-In. Visual identity combines coffee brown, near-black, warm off-white, and restrained amber/green status colors.

## 2. Goals
- Give staff one interface to review inventory and stock movements.
- Make low-stock items visible and actionable.
- Keep consumable stock separate from durable asset inventory.
- Provide searchable tables, focused forms, status badges, and report previews.
- Establish a stable front-end baseline before backend integration.

## 3. Non-goals for this iteration
- No backend, API, database, real authentication, or real role-based authorization.
- No purchasing workflow, point-of-sale, accounting, payroll, or recipe costing.
- No real email/SMS/push notifications.
- No production PDF/XLSX export. CSV and browser print are prototype conveniences.
- No deployment, CI/CD, or secrets management setup.

## 4. Roles (display simulation)
- **Admin:** intended to manage all modules.
- **Petugas:** intended to manage items, stock movements, and assets.
- **Pemilik:** intended to monitor dashboard and reports.
These are UI descriptions only; do not treat client-side state as a security boundary.

## 5. Information architecture
1. Login
2. Dashboard
3. Data Barang
4. Stok Barang
5. Inventaris
6. Kategori
7. Supplier
8. Laporan
9. Riwayat Aktivitas
10. Pengguna
11. Pengaturan

## 6. Functional scope
### Authentication and access UI
- Login/logout demonstration, profile dialog, user list CRUD demo, role selection.
- Explicitly communicate that authentication and permissions are simulated.

### Dashboard
- Summary cards: item types, asset units, stock units, low-stock count.
- Stock movement chart (incoming/outgoing).
- Low-stock attention list.
- Recent transactions and quick links.

### Data barang
- List, search, category filter, detail dialog, add/edit/delete.
- Auto-generated demo code (`BRG-####`).
- Fields: code, name, category, unit, stock, minimum, unit price, supplier.

### Stok barang
- Stock-in/out transaction form.
- State-based stock adjustment for valid transactions.
- Block stock-out quantity greater than current stock.
- Transaction history.
- Stock-take UI as a prototype; not persisted and does not update stock in this baseline.

### Inventaris
- List, search, condition filter, add/edit/delete.
- Auto-generated demo code (`INV-####`).
- Fields: name, category, quantity, condition, location, purchase date.
- Conditions: Baik, Perlu Perbaikan, Rusak, Dihapuskan.

### Kategori and supplier
- Category list with add/edit/delete demo state.
- Supplier list with add/edit/delete demo state and contact details.

### Laporan
- Select report type, date range, preview report data, browser print, CSV export.
- Report types: stock, stock movements, low stock, assets, asset condition.
- CSV export is the only implemented file export in this baseline.

### Activity, users, settings
- Activity timeline from dummy records.
- User list with role/status, add/edit/delete demo state.
- Cafe/report identity, default minimum stock, account/password UI.

## 7. UX and visual direction
- Desktop-first productivity workspace with responsive sidebar and mobile navigation.
- Dark espresso sidebar, warm neutral canvas, white cards, brown primary actions.
- Typography: Manrope headings, DM Sans body; readable hierarchy and compact data density.
- Use consistent 12–16px corner radii, restrained borders, soft shadows, visible focus states.
- Tables scroll horizontally on small screens; dialogs must be dismissible.
- Avoid decorative overload, gradients on every component, and excessive animation.
- Status meaning: green = safe/healthy, amber = attention, red = damaged/destructive.

## 8. Data and state
- All records are dummy examples defined in `src/data.js`.
- Mutable prototype data lives in React state and resets on reload.
- No localStorage persistence is promised.
- Do not claim the prototype has a backend or production-grade access control.

## 9. Acceptance criteria
- `npm install` and `npm run dev` start the application.
- `npm run build` completes without errors.
- Every navigation item opens a corresponding screen.
- Main screens render sample data and remain responsive.
- Item and asset create/edit/delete flows operate in local UI state.
- Stock-in/out updates the displayed stock and adds a transaction record.
- Stock-out above available quantity is rejected.
- Search and filters work for relevant list pages.
- Report date fields, print action, and CSV export are available.
- Login is clearly marked as a demo.
- No backend or out-of-scope feature is added.

## 10. Technical conventions
- React function components and hooks.
- Vite for local development and build.
- Tailwind CSS 3.x utility styling.
- Lucide React for icons; Recharts for dashboard chart.
- Keep sample records in `src/data.js`; avoid duplicating datasets inside pages.
- Prefer reusable components for buttons, fields, panels, badges, headings, and tables.
- No additional dependencies without a clear requirement.
- Indonesian labels and date/currency formatting (`id-ID`, `IDR`).

## 11. Known prototype gaps
- Authentication, roles, and permissions are not secured.
- Stock-take does not apply counted quantities.
- Category editing/deletion is a simple demo interaction and does not cascade/validate related records.
- Report date filter applies to transaction report only.
- Export supports CSV; PDF/XLSX need future implementation.
- Activity timeline includes illustrative records, not a complete audit log.
