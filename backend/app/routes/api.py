from flask import Blueprint, jsonify, request
from app.models import db, Comedian, Video

api_bp = Blueprint('api', __name__, url_prefix='/api')

@api_bp.route('/comedians', methods=['GET'])
def get_comedians():
    try:
        comedians = Comedian.query.all()
        return jsonify([c.to_dict() for c in comedians]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route('/comedians/<int:comedian_id>', methods=['GET'])
def get_comedian(comedian_id):
    try:
        comedian = Comedian.query.get(comedian_id)
        if not comedian:
            return jsonify({"error": "Comedian not found"}), 404
        return jsonify(comedian.to_dict()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@api_bp.route('/comedians', methods=['POST'])
def create_comedian():
    try:
        data = request.get_json() or {}
        name = data.get('name')
        if not name:
            return jsonify({"error": "Name is required"}), 400
            
        comedian = Comedian(
            name=name,
            profile_url=data.get('profile_url'),
            voting_url=data.get('voting_url'),
            bio=data.get('bio')
        )
        db.session.add(comedian)
        db.session.commit()
        return jsonify(comedian.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@api_bp.route('/comedians/<int:comedian_id>/videos', methods=['POST'])
def add_video(comedian_id):
    try:
        comedian = Comedian.query.get(comedian_id)
        if not comedian:
            return jsonify({"error": "Comedian not found"}), 404
            
        data = request.get_json() or {}
        ig_shortcode = data.get('ig_shortcode')
        if not ig_shortcode:
            return jsonify({"error": "ig_shortcode is required"}), 400
            
        video = Video(
            comedian_id=comedian_id,
            ig_shortcode=ig_shortcode,
            is_featured=data.get('is_featured', False)
        )
        db.session.add(video)
        db.session.commit()
        return jsonify(video.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500
