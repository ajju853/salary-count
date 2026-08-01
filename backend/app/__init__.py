from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

from .config import Config

db = SQLAlchemy()
migrate = Migrate()


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app, origins=config_class.CORS_ORIGINS)

    from .routes.salary import salary_bp
    from .routes.user import user_bp

    app.register_blueprint(salary_bp, url_prefix="/api")
    app.register_blueprint(user_bp, url_prefix="/api")

    return app
