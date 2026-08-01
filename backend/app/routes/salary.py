from flask import Blueprint, request, jsonify
from app.services.salary_service import calculate_salary
from app.utils.validators import salary_input_schema
from app.models.salary import SalaryCalculation
from app import db

salary_bp = Blueprint("salary", __name__)


@salary_bp.route("/salary/calculate", methods=["POST"])
def calculate():
    """Calculate salary breakdown from CTC inputs."""
    data = request.get_json(silent=True) or {}

    # Validate input
    errors = salary_input_schema.validate(data)
    if errors:
        return jsonify({"error": "Validation failed", "details": errors}), 400

    result = calculate_salary(data)

    # Save calculation to database (anonymously)
    try:
        calc = SalaryCalculation(
            ip_address=request.remote_addr,
            ctc=data["ctc"],
            bonus=data.get("bonus", 0),
            pf_employer=data.get("pf_employer", 0),
            pf_employee=data.get("pf_employee", 0),
            tax_regime=data.get("tax_regime", "new"),
            professional_tax=data.get("professional_tax", 0),
            age=data.get("age", 30),
            state=data.get("state", ""),
            gross_salary=result["gross_salary"],
            basic_salary=result["basic_salary"],
            hra=result["hra"],
            special_allowance=result["special_allowance"],
            income_tax=result["income_tax"],
            monthly_take_home=result["monthly_take_home"],
            yearly_take_home=result["yearly_take_home"],
        )
        db.session.add(calc)
        db.session.commit()
    except Exception:
        db.session.rollback()

    return jsonify(result)


@salary_bp.route("/salary/history", methods=["GET"])
def history():
    """Get recent calculation history."""
    calculations = SalaryCalculation.query.order_by(
        SalaryCalculation.created_at.desc()
    ).limit(50).all()

    return jsonify([
        {
            "id": c.id,
            "ctc": c.ctc,
            "bonus": c.bonus,
            "tax_regime": c.tax_regime,
            "monthly_take_home": c.monthly_take_home,
            "yearly_take_home": c.yearly_take_home,
            "created_at": c.created_at.isoformat(),
        }
        for c in calculations
    ])


@salary_bp.route("/salary/<int:calc_id>", methods=["DELETE"])
def delete_calculation(calc_id):
    """Delete a calculation by ID."""
    calc = SalaryCalculation.query.get_or_404(calc_id)
    db.session.delete(calc)
    db.session.commit()
    return jsonify({"message": "Calculation deleted"}), 200
