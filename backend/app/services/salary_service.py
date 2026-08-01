"""
Main salary calculation service.

Orchestrates PF, professional tax, and income tax calculations
to produce a complete salary breakdown.
"""

from app.services.tax_service import calculate_income_tax
from app.services.pf_service import calculate_pf
from app.utils.professional_tax import get_professional_tax


def calculate_salary(data: dict) -> dict:
    """
    Full salary breakdown from CTC and user inputs.

    Expected input fields:
      ctc, bonus (0), tax_regime ("new"), age (30),
      state (""), pf_employer (0), pf_employee (0),
      professional_tax_override (0), other_deductions (0),
      home_loan_interest (0), nps_employer (0)

    Returns a complete salary breakdown dict.
    """
    ctc = float(data.get("ctc", 0))
    bonus = float(data.get("bonus", 0))
    tax_regime = data.get("tax_regime", "new")
    age = int(data.get("age", 30))
    state = data.get("state", "")
    pf_employer_custom = float(data.get("pf_employer", 0))
    pf_employee_custom = float(data.get("pf_employee", 0))
    pt_override = float(data.get("professional_tax", 0))
    other_deductions = float(data.get("other_deductions", 0))
    home_loan_interest = float(data.get("home_loan_interest", 0))
    nps_employer = float(data.get("nps_employer", 0))

    # --- Step 1: Subtract employer PF and bonus from CTC to get gross salary ---
    # Basic salary is typically 40-50% of CTC; we use 50% as standard
    if pf_employer_custom > 0:
        employer_pf_yearly = pf_employer_custom * 12
    else:
        # Default: 12% of basic (basic = 50% of CTC without bonus)
        base_ctc = ctc - bonus
        basic_yearly = base_ctc * 0.50
        employer_pf_yearly = basic_yearly * 0.12

    gross_salary = ctc - employer_pf_yearly - bonus

    # --- Step 2: Basic salary breakdown ---
    basic_salary = gross_salary * 0.50
    hra = basic_salary * 0.50  # Typically 50% of basic
    special_allowance = gross_salary - basic_salary - hra
    if special_allowance < 0:
        special_allowance = 0

    # --- Step 3: Employee PF ---
    if pf_employee_custom > 0:
        employee_pf_yearly = pf_employee_custom * 12
        employee_pf_monthly = pf_employee_custom
    else:
        employee_pf_monthly = (basic_salary / 12) * 0.12
        employee_pf_yearly = employee_pf_monthly * 12

    # --- Step 4: Professional Tax ---
    pt_info = get_professional_tax(state, pt_override)
    professional_tax_yearly = pt_info["yearly"]

    # --- Step 5: HRA Exemption (only for old regime) ---
    hra_exemption = 0
    if tax_regime == "old":
        hra_received = hra
        hra_exemption = min(
            hra_received,
            hra_received * 0.50,  # 50% of HRA (metro) or 40%
            basic_salary * 0.10,  # Rent paid (assume 10% of basic as placeholder)
        )

    # --- Step 6: Income Tax ---
    tax_result = calculate_income_tax(
        gross_salary=gross_salary,
        tax_regime=tax_regime,
        age=age,
        basic_salary=basic_salary,
        hra_received=hra,
        hra_exemption=hra_exemption,
        other_deductions=other_deductions,
        pf_employee=employee_pf_yearly,
        professional_tax=professional_tax_yearly,
        home_loan_interest=home_loan_interest,
        nps_80ccd=nps_employer * 12 if nps_employer > 0 else 0,
    )

    income_tax = tax_result["tax"]
    taxable_income = tax_result["taxable_income"]
    effective_tax_rate = tax_result["effective_rate"]

    # --- Step 7: Total deductions ---
    total_deductions = (
        employee_pf_yearly
        + professional_tax_yearly
        + income_tax
        + other_deductions
    )

    # --- Step 8: Net salary ---
    yearly_take_home = gross_salary - total_deductions
    monthly_take_home = yearly_take_home / 12

    # --- Step 9: Monthly breakdown for chart ---
    monthly_gross = gross_salary / 12
    monthly_tax = income_tax / 12
    monthly_pf = employee_pf_yearly / 12
    monthly_pt = professional_tax_yearly / 12
    monthly_other = other_deductions / 12

    return {
        "ctc": ctc,
        "bonus": bonus,
        "gross_salary": round(gross_salary, 2),
        "basic_salary": round(basic_salary, 2),
        "hra": round(hra, 2),
        "special_allowance": round(special_allowance, 2),
        "employer_pf_yearly": round(employer_pf_yearly, 2),
        "employee_pf_yearly": round(employee_pf_yearly, 2),
        "employee_pf_monthly": round(employee_pf_monthly, 2),
        "professional_tax_yearly": round(professional_tax_yearly, 2),
        "taxable_income": round(taxable_income, 2),
        "income_tax": round(income_tax, 2),
        "total_deductions": round(total_deductions, 2),
        "yearly_take_home": round(yearly_take_home, 2),
        "monthly_take_home": round(monthly_take_home, 2),
        "effective_tax_rate": round(effective_tax_rate, 2),
        "tax_regime": tax_regime,
        "age": age,
        "state": state,
        # Monthly breakdown for bar chart
        "monthly_breakdown": {
            "gross": round(monthly_gross, 2),
            "tax": round(monthly_tax, 2),
            "pf": round(monthly_pf, 2),
            "pt": round(monthly_pt, 2),
            "other": round(monthly_other, 2),
            "take_home": round(monthly_take_home, 2),
        },
        # CTC breakdown for pie chart
        "ctc_breakdown": {
            "take_home": round(yearly_take_home, 2),
            "tax": round(income_tax, 2),
            "pf_employer": round(employer_pf_yearly, 2),
            "pf_employee": round(employee_pf_yearly, 2),
            "professional_tax": round(professional_tax_yearly, 2),
            "bonus": round(bonus, 2),
            "other": round(other_deductions, 2),
        },
    }
