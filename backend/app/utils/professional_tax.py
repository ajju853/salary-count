"""
Professional tax slabs by Indian state.

Professional tax is a state-level tax deducted from salary.
Maximum professional tax across India is Rs 2,500/month.
"""

STATE_PROFESSIONAL_TAX = {
    "andhra_pradesh": {"monthly": 200, "capped": 2500},
    "bihar": {"monthly": 167, "capped": 2083},
    "chhattisgarh": {"monthly": 150, "capped": 2500},
    "gujarat": {"monthly": 200, "capped": 2500},
    "karnataka": {"monthly": 200, "capped": 2500},
    "kerala": {"monthly": 208, "capped": 2500},
    "madhya_pradesh": {"monthly": 208, "capped": 2500},
    "maharashtra": {"monthly": 200, "capped": 2500},
    "odisha": {"monthly": 200, "capped": 2500},
    "rajasthan": {"monthly": 167, "capped": 2500},
    "tamil_nadu": {"monthly": 208, "capped": 2500},
    "telangana": {"monthly": 200, "capped": 2500},
    "tripura": {"monthly": 167, "capped": 2500},
    "west_bengal": {"monthly": 167, "capped": 2500},
    "uttar_pradesh": {"monthly": 0, "capped": 0},
    "delhi": {"monthly": 0, "capped": 0},
    "punjab": {"monthly": 200, "capped": 2500},
    "haryana": {"monthly": 150, "capped": 2500},
    "assam": {"monthly": 167, "capped": 2083},
    "jammu_kashmir": {"monthly": 0, "capped": 0},
    "jharkhand": {"monthly": 0, "capped": 0},
    "goa": {"monthly": 100, "capped": 200},
    "himachal_pradesh": {"monthly": 0, "capped": 0},
    "puducherry": {"monthly": 0, "capped": 0},
    "lakshadweep": {"monthly": 0, "capped": 0},
    "nagaland": {"monthly": 167, "capped": 2500},
    "meghalaya": {"monthly": 167, "capped": 2500},
    "manipur": {"monthly": 167, "capped": 2083},
    "mizoram": {"monthly": 167, "capped": 2083},
    "arunachal_pradesh": {"monthly": 0, "capped": 0},
    "sikkim": {"monthly": 0, "capped": 0},
}


def get_professional_tax(
    state: str = "",
    custom_pt: float = 0,
) -> dict:
    """Return monthly and yearly professional tax for a given state."""
    if custom_pt > 0:
        return {
            "monthly": round(custom_pt, 2),
            "yearly": round(custom_pt * 12, 2),
            "state": "custom",
        }

    key = state.lower().replace(" ", "_")
    slab = STATE_PROFESSIONAL_TAX.get(key, {"monthly": 0, "capped": 0})

    return {
        "monthly": round(slab["monthly"], 2),
        "yearly": round(slab["monthly"] * 12, 2),
        "state": state,
    }
