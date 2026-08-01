"""
Provident Fund (PF) calculation service.

PF contribution is typically 12% of basic salary for both employer and employee.
Employer contribution is split into:
  - 8.33% towards EPS (Employee Pension Scheme, capped at 15,000/mo = 1,250/mo)
  - Remaining goes to EPF
Employee contribution goes entirely to EPF.
"""


def calculate_pf(
    basic_salary_monthly: float,
    pf_employer_pct: float = 12.0,
    pf_employee_pct: float = 12.0,
    custom_employer_pf: float = 0,
    custom_employee_pf: float = 0,
) -> dict:
    """
    Calculate employer and employee PF contributions.

    If custom values are provided (non-zero), use them directly.
    Otherwise calculate from basic salary.

    Returns: employer_pf_monthly, employee_pf_monthly, employer_pf_yearly, employee_pf_yearly
    """
    if custom_employer_pf > 0:
        employer_pf_monthly = custom_employer_pf
    else:
        employer_pf_monthly = basic_salary_monthly * (pf_employer_pct / 100)

    if custom_employee_pf > 0:
        employee_pf_monthly = custom_employee_pf
    else:
        employee_pf_monthly = basic_salary_monthly * (pf_employee_pct / 100)

    return {
        "employer_pf_monthly": round(employer_pf_monthly, 2),
        "employee_pf_monthly": round(employee_pf_monthly, 2),
        "employer_pf_yearly": round(employer_pf_monthly * 12, 2),
        "employee_pf_yearly": round(employee_pf_monthly * 12, 2),
    }
