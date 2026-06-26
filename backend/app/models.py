from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Comedian(db.Model):
    __tablename__ = 'comedians'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    profile_url = db.Column(db.String(255), nullable=True)
    voting_url = db.Column(db.String(255), nullable=True)
    bio = db.Column(db.Text, nullable=True)
    
    # Relationship to Video model (cascade delete makes sure orphan videos are deleted when comedian is deleted)
    videos = db.relationship('Video', backref='comedian', lazy=True, cascade="all, delete-orphan")

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'profile_url': self.profile_url,
            'voting_url': self.voting_url,
            'bio': self.bio,
            'videos': [video.to_dict() for video in self.videos]
        }


class Video(db.Model):
    __tablename__ = 'videos'
    
    id = db.Column(db.Integer, primary_key=True)
    comedian_id = db.Column(db.Integer, db.ForeignKey('comedians.id', ondelete='CASCADE'), nullable=False)
    ig_shortcode = db.Column(db.String(50), nullable=False)
    is_featured = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'comedian_id': self.comedian_id,
            'ig_shortcode': self.ig_shortcode,
            'is_featured': self.is_featured
        }
