"""
Indian income tax calculation for FY 2024-25 (AY 2025-26).

Supports both Old and New tax regimes with accurate slab rates,
standard deduction, rebates, and surcharge.
"""


def calculate_tax_new_regime(taxable_income: float, age: int = 30) -> float:
    """Calculate tax under New Regime (FY 2024-25)."""
    tax = 0.0
    slabs = [
        (400000, 0.00),
        (400000, 0.05),
        (800000, 0.10),
        (1200000, 0.15),
        (1600000, 0.20),
        (2000000, 0.25),
        (float("inf"), 0.30),
    ]

    remaining = taxable_income
    for limit, rate in slabs:
        if remaining <= 0:
            break
        slab_amount = min(remaining, limit)
        tax += slab_amount * rate
        remaining -= slab_amount

    # Standard deduction of Rs 75,000 already applied before calling
    # Section 87A rebate: if taxable income <= 7,00,000, rebate up to Rs 25,000
    # Since we already subtracted standard deduction, taxable_income here is after std deduction
    # Under new regime, if total income <= 7,00,000 (before std deduction, so taxable_income <= 6,25,000), full rebate
    # Actually, under new regime FY 2024-25: if taxable income <= 7,00,000, tax rebate u/s 87A = tax amount (max 25,000)
    if taxable_income <= 700000:
        tax = min(tax, 25000)

    # Add 4% Health & Education Cess
    tax *= 1.04

    # Surcharge (for very high incomes)
    tax = _apply_surcharge(tax, taxable_income)

    return round(tax, 2)


def calculate_tax_old_regime(taxable_income: float, age: int = 30) -> float:
    """Calculate tax under Old Regime (FY 2024-25)."""
    if age < 60:
        slabs = [
            (250000, 0.00),
            (250000, 0.05),
            (500000, 0.20),
            (float("inf"), 0.30),
        ]
    elif age < 80:
        slabs = [
            (300000, 0.00),
            (300000, 0.05),
            (500000, 0.20),
            (float("inf"), 0.30),
        ]
    else:
        slabs = [
            (500000, 0.00),
            (0, 0.00),  # Already covered
            (500000, 0.20),
            (float("inf"), 0.30),
        ]

    tax = 0.0
    remaining = taxable_income
    for limit, rate in slabs:
        if remaining <= 0 or limit == 0:
            continue
        slab_amount = min(remaining, limit)
        tax += slab_amount * rate
        remaining -= slab_amount

    # Section 87A rebate: if taxable income <= 5,00,000
    if taxable_income <= 500000:
        tax = 0

    # Add 4% Health & Education Cess
    tax *= 1.04

    # Surcharge
    tax = _apply_surcharge(tax, taxable_income)

    return round(tax, 2)


def _apply_surcharge(tax: float, taxable_income: float) -> float:
    """Apply surcharge based on income level."""
    if taxable_income > 50000000:
        surcharge_rate = 0.37  # 37% for income > 5 Cr
    elif taxable_income > 20000000:
        surcharge_rate = 0.25  # 25% for income > 2 Cr
    elif taxable_income > 10000000:
        surcharge_rate = 0.15  # 15% for income > 1 Cr
    elif taxable_income > 5000000:
        surcharge_rate = 0.10  # 10% for income > 50 Lakh
    else:
        return tax

    # Marginal relief may reduce the surcharge
    tax += tax * surcharge_rate
    return tax


def calculate_income_tax(
    gross_salary: float,
    tax_regime: str,
    age: int = 30,
    basic_salary: float = 0,
    hra_received: float = 0,
    hra_exemption: float = 0,
    other_deductions: float = 0,
    pf_employee: float = 0,
    professional_tax: float = 0,
    home_loan_interest: float = 0,
    nps_80ccd: float = 0,
) -> dict:
    """
    Calculate income tax with full breakdown.

    Returns dict with: taxable_income, tax, effective_rate
    """
    if tax_regime == "new":
        # New regime: standard deduction = 75,000 (FY 2024-25)
        standard_deduction = 75000
        # Under new regime, most exemptions are NOT allowed
        taxable_income = max(gross_salary - standard_deduction, 0)

        # Section 80CCD(2) employer NPS contribution (up to 14% of basic) is allowed
        if nps_80ccd > 0:
            nps_deduction = min(nps_80ccd, basic_salary * 0.14, 50000)
            taxable_income = max(taxable_income - nps_deduction, 0)

        tax = calculate_tax_new_regime(taxable_income, age)
    else:
        # Old regime: standard deduction = 50,000
        standard_deduction = 50000
        deductions = standard_deduction

        # HRA exemption
        deductions += hra_exemption

        # Section 80C (max 1,50,000) - PF employee contribution part of it
        sec_80c = min(pf_employee, 150000)
        deductions += sec_80c

        # Section 80CCD(1B) NPS additional (max 50,000)
        nps_80ccd1b = max(nps_80ccd - min(pf_employee, 150000), 0)
        nps_deduction = min(nps_80ccd1b, 50000)
        deductions += nps_deduction

        # Section 24(b) - Home loan interest (max 2,00,000)
        home_loan_deduction = min(home_loan_interest, 200000)
        deductions += home_loan_deduction

        # Other deductions (LTA, medical, etc.)
        deductions += other_deductions

        taxable_income = max(gross_salary - deductions, 0)
        tax = calculate_tax_old_regime(taxable_income, age)

    effective_rate = (tax / gross_salary * 100) if gross_salary > 0 else 0

    return {
        "taxable_income": round(taxable_income, 2),
        "tax": round(tax, 2),
        "effective_rate": round(effective_rate, 2),
    }
