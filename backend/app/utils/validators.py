from marshmallow import Schema, fields, validate


class SalaryInputSchema(Schema):
    ctc = fields.Float(required=True, validate=validate.Range(min=0))
    bonus = fields.Float(load_default=0, validate=validate.Range(min=0))
    tax_regime = fields.String(
        load_default="new", validate=validate.OneOf(["old", "new"])
    )
    age = fields.Integer(load_default=30, validate=validate.Range(min=18, max=100))
    state = fields.String(load_default="")
    pf_employer = fields.Float(load_default=0, validate=validate.Range(min=0))
    pf_employee = fields.Float(load_default=0, validate=validate.Range(min=0))
    professional_tax = fields.Float(load_default=0, validate=validate.Range(min=0))
    other_deductions = fields.Float(load_default=0, validate=validate.Range(min=0))
    home_loan_interest = fields.Float(load_default=0, validate=validate.Range(min=0))
    nps_employer = fields.Float(load_default=0, validate=validate.Range(min=0))


salary_input_schema = SalaryInputSchema()
