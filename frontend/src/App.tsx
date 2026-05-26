import './App.css'

type ChipTone = 'alert' | 'critical' | 'warning' | 'info' | 'success' | 'neutral'

type ChipProps = {
  label: string
  tone?: ChipTone
}

type InfoCardProps = {
  title: string
  eyebrow?: string
  children: React.ReactNode
}

type DetailRow = {
  label: string
  value: string
  meta?: string
  tone?: ChipTone
}

const alertChips: ChipProps[] = [
  { label: 'Penicillin', tone: 'critical' },
  { label: 'Fall Risk', tone: 'warning' },
  { label: 'DNR', tone: 'alert' },
]

const navItems = [
  { label: 'Dashboard', code: 'DB', active: true },
  { label: 'Encounters', code: 'EN' },
  { label: 'Orders', code: 'OR' },
  { label: 'Labs', code: 'LB' },
  { label: 'Medications', code: 'RX' },
  { label: 'Allergies', code: 'AL' },
  { label: 'Documents', code: 'DC' },
  { label: 'Billing', code: 'BL' },
  { label: 'Appointments', code: 'AP' },
]

const quickActions = [
  'Add Note',
  'Order Labs',
  'Order Imaging',
  'Referral',
  'Print Label',
  'Billing',
]

const problemList: DetailRow[] = [
  { label: 'Type 2 Diabetes Mellitus', value: 'Active', tone: 'success' },
  { label: 'Hypertension', value: 'Active', tone: 'success' },
  { label: 'Osteoarthritis, Bilateral Knees', value: 'Active', tone: 'success' },
]

const allergies: DetailRow[] = [
  { label: 'Penicillin', value: 'Severe', tone: 'critical' },
  { label: 'Latex', value: 'Moderate', tone: 'warning' },
]

const medications: DetailRow[] = [
  { label: 'Metformin 1000mg', value: 'BID', meta: 'Oral tablet' },
  { label: 'Lisinopril 20mg', value: 'Daily', meta: 'Blood pressure' },
  { label: 'Atorvastatin 40mg', value: 'Nightly', meta: 'Cholesterol' },
]

const labs: DetailRow[] = [
  { label: 'HbA1c', value: '7.2%', meta: 'High', tone: 'warning' },
  { label: 'Glucose, Fasting', value: '128 mg/dL', meta: 'High', tone: 'warning' },
  { label: 'LDL Cholesterol', value: '110 mg/dL', meta: 'Result', tone: 'info' },
]

const immunizations: DetailRow[] = [
  { label: 'Influenza, Seasonal', value: 'Completed', meta: '09/18/2025', tone: 'info' },
  { label: 'COVID-19, Moderna Booster', value: 'Completed', meta: '10/29/2025', tone: 'info' },
]

const pendingOrders: DetailRow[] = [
  { label: 'Comprehensive Metabolic Panel', value: 'Lab', meta: 'Pending', tone: 'warning' },
  { label: 'X-Ray Bilateral Knees', value: 'Imaging', meta: 'Scheduled', tone: 'info' },
]

const recentActivity: DetailRow[] = [
  { label: 'Lab Order', value: 'Comprehensive Metabolic Panel', meta: 'Pending', tone: 'warning' },
  { label: 'Office Visit', value: 'Follow-up Diabetes', meta: 'Completed', tone: 'success' },
  { label: 'Lab Results', value: 'HbA1c', meta: 'Completed', tone: 'success' },
]

const referrals: DetailRow[] = [
  { label: 'Orthopedics', value: 'Dr. Johnson', meta: 'Requested 03/21/2026', tone: 'info' },
]

function Chip({ label, tone = 'neutral' }: ChipProps) {
  return <span className={`chip chip--${tone}`}>{label}</span>
}

function InfoCard({ title, eyebrow, children }: InfoCardProps) {
  return (
    <section className="info-card">
      <header className="info-card__header">
        <div>
          {eyebrow ? <p className="info-card__eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
        </div>
        <button className="card-action" type="button">
          View all
        </button>
      </header>
      <div className="info-card__body">{children}</div>
    </section>
  )
}

function DetailList({ items }: { items: DetailRow[] }) {
  return (
    <div className="detail-list">
      {items.map((item) => (
        <article className="detail-row" key={`${item.label}-${item.value}`}>
          <div className="detail-row__copy">
            <p className="detail-row__label">{item.label}</p>
            {item.meta ? <p className="detail-row__meta">{item.meta}</p> : null}
          </div>
          <div className="detail-row__value">
            <span>{item.value}</span>
            {item.tone ? <Chip label={item.meta ?? item.value} tone={item.tone} /> : null}
          </div>
        </article>
      ))}
    </div>
  )
}

function QuickActionButton({ label }: { label: string }) {
  return (
    <button className="quick-action" type="button">
      <span className="quick-action__icon" aria-hidden="true">
        +
      </span>
      <span>{label}</span>
    </button>
  )
}

function App() {
  return (
    <div className="app-shell">
      <aside className="patient-nav" aria-label="Patient navigation">
        <div className="patient-nav__brand">
          <div className="patient-nav__logo">PH</div>
          <div>
            <p className="patient-nav__eyebrow">Clinical Workspace</p>
            <h1>Patient Hub</h1>
          </div>
        </div>

        <nav className="patient-nav__links">
          {navItems.map((item) => (
            <button
              className={`nav-link${item.active ? ' nav-link--active' : ''}`}
              key={item.label}
              type="button"
            >
              <span className="nav-link__icon" aria-hidden="true">
                {item.code}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="nav-link nav-link--logout" type="button">
          <span className="nav-link__icon" aria-hidden="true">
            LO
          </span>
          <span>Logout</span>
        </button>
      </aside>

      <main className="workspace">
        <section className="patient-header">
          <div className="patient-header__identity">
            <div className="avatar" aria-hidden="true">
              SJ
            </div>
            <div>
              <p className="patient-header__eyebrow">Patient Summary</p>
              <h2>Johnson, Sarah M.</h2>
              <p className="patient-header__meta">
                58y F <span>•</span> DOB: 03/15/1967 <span>•</span> MRN: 12345678
                <span>•</span> Acct: A00987654
              </p>
              <p className="patient-header__insurance">Blue Cross Blue Shield</p>
            </div>
          </div>

          <div className="patient-header__status">
            <div className="patient-header__dates">
              <div>
                <span className="label">Last Visit</span>
                <strong>02/28/2026</strong>
              </div>
              <div>
                <span className="label">Next Appt</span>
                <strong>04/15/2026</strong>
              </div>
            </div>
            <div className="patient-header__chips">
              {alertChips.map((chip) => (
                <Chip key={chip.label} label={chip.label} tone={chip.tone} />
              ))}
            </div>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-column">
            <InfoCard title="Problem List" eyebrow="Clinical Overview">
              <DetailList items={problemList} />
            </InfoCard>

            <InfoCard title="Allergies" eyebrow="Safety">
              <DetailList items={allergies} />
            </InfoCard>

            <InfoCard title="Active Medications" eyebrow="Therapies">
              <DetailList items={medications} />
            </InfoCard>

            <InfoCard title="Recent Labs" eyebrow="Diagnostic Results">
              <DetailList items={labs} />
            </InfoCard>

            <InfoCard title="Immunizations" eyebrow="Preventive Care">
              <DetailList items={immunizations} />
            </InfoCard>
          </div>

          <div className="dashboard-column">
            <InfoCard title="Quick Actions" eyebrow="Visit Workflow">
              <div className="quick-actions">
                {quickActions.map((action) => (
                  <QuickActionButton key={action} label={action} />
                ))}
              </div>
            </InfoCard>

            <InfoCard title="Pending Orders" eyebrow="Open Items">
              <DetailList items={pendingOrders} />
            </InfoCard>

            <InfoCard title="Recent Activity" eyebrow="Timeline">
              <DetailList items={recentActivity} />
            </InfoCard>

            <InfoCard title="Referrals" eyebrow="Care Coordination">
              <DetailList items={referrals} />
            </InfoCard>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
