from .salary_service import calculate_salary
from .tax_service import calculate_income_tax, calculate_tax_new_regime, calculate_tax_old_regime
from .pf_service import calculate_pf

__all__ = [
    "calculate_salary",
    "calculate_income_tax",
    "calculate_tax_new_regime",
    "calculate_tax_old_regime",
    "calculate_pf",
]
