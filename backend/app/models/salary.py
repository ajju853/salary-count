from datetime import datetime, timezone

from app import db


class SalaryCalculation(db.Model):
    __tablename__ = "salary_calculations"

    id = db.Column(db.Integer, primary_key=True)
    ip_address = db.Column(db.String(45), nullable=True)
    ctc = db.Column(db.Float, nullable=False)
    bonus = db.Column(db.Float, default=0)
    pf_employer = db.Column(db.Float, default=0)
    pf_employee = db.Column(db.Float, default=0)
    tax_regime = db.Column(db.String(10), default="new")
    professional_tax = db.Column(db.Float, default=0)
    age = db.Column(db.Integer, default=30)
    state = db.Column(db.String(50), default="")
    gross_salary = db.Column(db.Float, default=0)
    basic_salary = db.Column(db.Float, default=0)
    hra = db.Column(db.Float, default=0)
    special_allowance = db.Column(db.Float, default=0)
    income_tax = db.Column(db.Float, default=0)
    monthly_take_home = db.Column(db.Float, default=0)
    yearly_take_home = db.Column(db.Float, default=0)
    created_at = db.Column(
        db.DateTime, default=lambda: datetime.now(timezone.utc)
    )
