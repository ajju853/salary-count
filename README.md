# 🇮🇳 Salary Calculator India

Free, open-source Indian salary calculator. Convert CTC to in-hand take-home salary with accurate tax calculations for **FY 2024-25**.

## Features

- **CTC to In-Hand Calculator** — Full salary breakdown with basic, HRA, allowances
- **New & Old Tax Regimes** — FY 2024-25 tax slabs with Section 87A rebate, surcharge, cess
- **Professional Tax** — State-wise automatic calculation for all Indian states
- **PF Calculator** — Employer & employee PF (12% of basic, configurable)
- **Interactive Charts** — CTC pie chart breakdown + monthly bar graph
- **SEO Pages** — Pre-built `/salary/10-lpa`, `/salary/12-lpa`, etc.
- **Tax Guide** — Complete tax slab reference for both regimes
- **Calculation History** — Recent calculations stored in PostgreSQL
- **Dark Mode** — Automatic system preference detection
- **Mobile Responsive** — Works on all devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Charts | Recharts |
| Data Fetching | TanStack Query, Axios |
| Forms | React Hook Form |
| Backend | Python Flask, SQLAlchemy, Marshmallow |
| Database | PostgreSQL (SQLite for dev fallback) |
| Hosting | Cloudflare Pages (frontend), Render/Railway (backend) |

## Project Structure

```
salary-calculator/
├── backend/
│   ├── app/
│   │   ├── __init__.py          # Flask app factory
│   │   ├── config.py            # Configuration
│   │   ├── models/
│   │   │   ├── salary.py        # SalaryCalculation model
│   │   │   └── user.py          # User model (future)
│   │   ├── services/
│   │   │   ├── salary_service.py  # Main orchestrator
│   │   │   ├── tax_service.py     # Income tax engine
│   │   │   └── pf_service.py      # PF calculator
│   │   ├── routes/
│   │   │   ├── salary.py        # POST/GET/DELETE APIs
│   │   │   └── user.py          # User routes (placeholder)
│   │   └── utils/
│   │       ├── validators.py    # Marshmallow schemas
│   │       └── professional_tax.py  # State PT slabs
│   ├── app.py                   # Entry point
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── SalaryForm.tsx
│   │   │   ├── SalaryResult.tsx
│   │   │   ├── TaxBreakdown.tsx
│   │   │   ├── PFBreakdown.tsx
│   │   │   ├── CTCPieChart.tsx
│   │   │   ├── MonthlyBarChart.tsx
│   │   │   └── FAQ.tsx
│   │   ├── pages/
│   │   │   ├── CalculatorPage.tsx
│   │   │   ├── HistoryPage.tsx
│   │   │   ├── TaxGuidePage.tsx
│   │   │   └── SEOSalaryPage.tsx
│   │   ├── hooks/useSalary.ts
│   │   ├── services/api.ts
│   │   ├── types/index.ts
│   │   ├── utils/helpers.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
└── docs/
```

## Quick Start

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Install dependencies
pip install -r requirements.txt

# Set up database (PostgreSQL or SQLite fallback)
# For PostgreSQL: update DATABASE_URL in .env
# For quick start: SQLite works automatically

# Run the server
python app.py
```

Backend runs at **http://localhost:5000**

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs at **http://localhost:5173** (proxies `/api` to backend)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/salary/calculate` | Calculate salary breakdown |
| GET | `/api/salary/history` | Get recent calculations |
| DELETE | `/api/salary/{id}` | Delete a calculation |

### Calculate Request

```json
{
  "ctc": 1200000,
  "bonus": 100000,
  "tax_regime": "new",
  "age": 30,
  "state": "Maharashtra"
}
```

### Calculate Response

```json
{
  "monthly_take_home": 75231,
  "yearly_take_home": 902772,
  "income_tax": 92000,
  "gross_salary": 1000000,
  "effective_tax_rate": 6.13,
  "monthly_breakdown": { ... },
  "ctc_breakdown": { ... }
}
```

## Tax Rules (FY 2024-25)

### New Regime
- Standard Deduction: ₹75,000
- Slabs: 0% (₹0-4L), 5% (₹4-8L), 10% (₹8-12L), 15% (₹12-16L), 20% (₹16-20L), 25% (₹20-24L), 30% (₹24L+)
- 87A Rebate: Full rebate if taxable income ≤ ₹7,00,000
- 4% Health & Education Cess

### Old Regime
- Standard Deduction: ₹50,000
- Slabs: 0% (₹0-2.5L), 5% (₹2.5-5L), 20% (₹5-10L), 30% (₹10L+)
- Deductions: 80C, 80D, 24(b), HRA, LTA
- 87A Rebate: If taxable income ≤ ₹5,00,000

## Future Features

- [ ] Offer Comparison Tool
- [ ] Salary Hike Calculator
- [ ] EMI Calculator
- [ ] PF Calculator (standalone)
- [ ] Gratuity Calculator
- [ ] Leave Encashment Calculator
- [ ] Salary Slip Generator (PDF)
- [ ] WhatsApp Share
- [ ] Google Login
- [ ] AI Tax Optimization Suggestions

## License

MIT
