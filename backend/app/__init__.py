from flask import Flask
from flask_cors import CORS
from app.config import ActiveConfig
from app.models import db


def create_app(config_class=None):
    if config_class is None:
        config_class = ActiveConfig

    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)

    # Configure CORS to allow access from local and deployed frontend
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register blueprints
    from app.routes.api import api_bp
    app.register_blueprint(api_bp)

    @app.route('/health')
    def health():
        db_type = app.config['SQLALCHEMY_DATABASE_URI'].split('://')[0]
        return {"status": "ok", "db": db_type}, 200

    return app
