/*
 * Applications section: each entry is one app card. Clicking a card opens a
 * gallery of that app's screens.
 *
 * To add an app:
 *   1. Put its images in assets/apps/ (WebP, about 2000 px wide, is ideal).
 *   2. Copy an entry below and fill it in. The first screen is used as the card image.
 * An app with no screens yet shows a "Preview coming soon" card.
 *
 * App fields:
 *   name        App name (required)
 *   category    Short label shown above the name, e.g. "Healthcare SaaS"
 *   description One or two sentences about what the app does
 *   platforms   Tags shown on the card, e.g. ['iOS', 'Android']
 *   background  Optional colour behind the images, matched to their edges
 *   screens     List of { image, title, caption, alt } shown in the gallery
 */
window.IWB_APPS = [
  {
    name: 'Smile City Center Clinic System',
    category: 'Healthcare SaaS',
    description: 'A complete dental clinic platform: appointments, patient files with dental charts, billing, reports, reminders and voice entry in three languages.',
    platforms: ['Next.js 15', 'Cloudflare Workers', 'D1 · Prisma', 'EN · FR · AR voice'],
    background: '#F6F8FB',
    screens: [
      {
        image: 'assets/apps/smile-clinic-cover.webp',
        title: 'Smile City Center Clinic System',
        caption: 'Desktop and mobile, with appointments, patient files, billing and reminders.',
        alt: 'Smile City Center Clinic System shown on a desktop browser and two phones'
      },
      {
        image: 'assets/apps/smile-clinic-dashboard.webp',
        title: 'Daily dashboard',
        caption: "Today's visits, waiting room, collections and no-show rate at a glance.",
        alt: "Clinic dashboard with visits today, monthly collections, unpaid balances, today's schedule and waiting room"
      },
      {
        image: 'assets/apps/smile-clinic-dental-chart.webp',
        title: 'Interactive dental chart',
        caption: 'FDI chart with nine conditions, colour-coded and editable by doctors.',
        alt: 'Patient profile with a medical alert and a colour-coded FDI dental chart'
      },
      {
        image: 'assets/apps/smile-clinic-voice.webp',
        title: 'Fill by voice',
        caption: 'Speak in English, French or Arabic and the form fills itself for review.',
        alt: 'New patient form filled automatically from a spoken sentence, with each detected field highlighted'
      },
      {
        image: 'assets/apps/smile-clinic-mobile.webp',
        title: 'Patient care in your pocket',
        caption: 'Profile with medical alert, dental chart and calendar.',
        alt: "Three phone screens showing a patient profile, a dental chart and the doctors' day calendar"
      }
    ]
  },
  {
    name: 'IWB CRM',
    category: 'Agency CRM \u00b7 Internal tool',
    description: 'Our own client and billing workspace: clients, sales pipeline, invoices, domain and hosting renewals, income tracking and team roles in one place.',
    platforms: ['Clients & pipeline', 'Invoicing', 'Renewals', 'Team roles'],
    background: '#E7EEF9',
    screens: [
      { image: 'assets/apps/iwb-crm-dashboard.webp', title: 'Dashboard', caption: 'Clients, collections, outstanding budget, renewals and cash flow at a glance.', alt: 'IWB CRM dashboard with key totals, a six-month cash flow chart, pipeline stages and upcoming renewals' },
      { image: 'assets/apps/iwb-crm-clients.webp', title: 'Clients', caption: 'Every client with services, stage, budget, payments and next renewal.', alt: 'Client list showing services, project stage, budget, paid and remaining amounts and next renewal' },
      { image: 'assets/apps/iwb-crm-client-profile.webp', title: 'Client profile', caption: 'Contact details, services, payments, hosting and domains for each client.', alt: 'Client profile panel with budget, paid and remaining amounts, details, services and hosting and domains' },
      { image: 'assets/apps/iwb-crm-pipeline.webp', title: 'Sales pipeline', caption: 'Deals move from new lead to launch on a drag-and-drop board.', alt: 'Kanban pipeline with deals in New Lead, Discovery, Quotation and Deposit columns' },
      { image: 'assets/apps/iwb-crm-invoices.webp', title: 'Invoices', caption: 'Invoiced, paid, unpaid and overdue totals with status filters.', alt: 'Invoice list with totals for invoiced, paid, unpaid and overdue, and each invoice status' },
      { image: 'assets/apps/iwb-crm-invoice.webp', title: 'Branded invoice', caption: 'Print or save as PDF, send on WhatsApp or email, and record payments.', alt: 'Branded IWB invoice marked partially paid, with line items, total and balance due' },
      { image: 'assets/apps/iwb-crm-renewals.webp', title: 'Renewals', caption: 'Domains, hosting and care plans grouped by due date, with WhatsApp reminders.', alt: 'Renewals list grouped into overdue, due in 7 days and due in 30 days' },
      { image: 'assets/apps/iwb-crm-billing.webp', title: 'Billing tracker', caption: 'Income against expenses, net profit and who still owes.', alt: 'Billing tracker with income, invoiced, expenses and net profit totals, an income versus expenses chart and outstanding balances' },
      { image: 'assets/apps/iwb-crm-team.webp', title: 'Team', caption: 'Users with roles and permissions for sales, accounting and more.', alt: 'Team list with members, roles, status and last sign-in' },
      { image: 'assets/apps/iwb-crm-sign-in.webp', title: 'Sign in', caption: 'Secure sign-in to the IWB client and billing workspace.', alt: 'IWB CRM sign-in screen with the IWB logo, email and password fields' }
    ]
  }
];
