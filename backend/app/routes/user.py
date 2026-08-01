from flask import Blueprint, request, jsonify

user_bp = Blueprint("user", __name__)


@user_bp.route("/users", methods=["GET"])
def get_users():
    """Placeholder for future user management."""
    return jsonify({"message": "User management coming soon"}), 501
