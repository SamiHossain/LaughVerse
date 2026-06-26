import os
from dotenv import load_dotenv

# Load environment variables from a .env file if it exists
load_dotenv()

# Default to SQLite for easy local development — no PostgreSQL required.
# Set DATABASE_URL in your .env to switch to PostgreSQL for production.
_DEFAULT_DB = 'sqlite:///laughverse.db'

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'laughverse_dev_secret_key_123')
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', _DEFAULT_DB)
    SQLALCHEMY_TRACK_MODIFICATIONS = False

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

# Active config: reads APP_ENV env var; defaults to development
config_map = {
    'production': ProductionConfig,
    'development': DevelopmentConfig,
}
ActiveConfig = config_map.get(os.environ.get('APP_ENV', 'development'), DevelopmentConfig)
