import os
import sys

# Ensure backend directory is in Python path for imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import create_app
from app.models import db, Comedian, Video

SEED_DATA = [
    {
        "name": "Sharar Shayor",
        "profile_url": "https://www.instagram.com/shararshayor/",
        "voting_url": "https://www.marveloftomorrow.com/nominees/shayor",
        "bio": "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
        "shortcodes": [
            "DWmL6nHST81", "DVZBgvPE2fd", "DPrHnO9k_XD", "DMFw2iryypX",
            "DLaCSPQyztr", "DHgf_IqSQDX", "DG0-5YoyUwx", "DC4CnYuyNcF",
            "DBWPl2pS4jf", "DA0-A3eyF19", "C9AiS8tSTxW", "C8pZq5qyLhM",
            "C5kiq2pylRt", "C5Ky8XyySpJ", "CzqWY79SCTj", "Cy3V_6pSHRZ"
        ]
    },
    {
        "name": "Khondokar Zubayer",
        "profile_url": "https://www.instagram.com/_zubidubi/",
        "voting_url": "https://www.marveloftomorrow.com/nominees/k-zubayer",
        "bio": "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
        "shortcodes": [
            "DUTJTwaE0Xk", "C_0nrx3SPqZ", "DWyx_FFk1Si", "DWl1k2VEzgG",
            "DWTo_BIE2j0", "DWO3d9oEwY5", "DVvYPImE4-S", "DVgVMiSk-7C",
            "DVWTxzCE4HC", "DU0vWfsAsQv", "DUnRDdYkxVW", "DRmrXydEzNT",
            "DQwlKMzE_8m", "DQb-zAYkxLS", "DMdGS1dIrwM", "DIOxs2-yLkJ",
            "DHOd0zGS9lT", "DHL-NfYySjS", "C_vf7xxSUo5", "C-X7F77SR_S",
            "C6MO0WGS4Bq", "C2cs3Amyytk", "C2Ko3fJSmQ_", "C0jlq9wPWDI"
        ]
    },
    {
        "name": "Tashdid Ashrar Dip",
        "profile_url": "https://www.instagram.com/tashdidd_/",
        "voting_url": "https://www.marveloftomorrow.com/nominees/tashdid-ashrar",
        "bio": "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
        "shortcodes": [
            "DZc_ZaejwXU", "DXMwUtTEajp", "DXE5stxlnG2", "DUnp-sRlcve",
            "DUDvN5Wgoo0", "DT7zuDEEgNu", "DTxjnIWjf6D", "DIlXNfsBgUc"
        ]
    }
]


def seed_database():
    app = create_app()
    with app.app_context():
        print("Ensuring tables are created...")
        db.create_all()

        print("Cleaning up old database entries...")
        db.session.query(Video).delete()
        db.session.query(Comedian).delete()
        db.session.commit()

        print("Seeding comedians and videos...")
        for data in SEED_DATA:
            comedian = Comedian(
                name=data["name"],
                profile_url=data["profile_url"],
                voting_url=data["voting_url"],
                bio=data["bio"]
            )
            db.session.add(comedian)
            db.session.flush()  # Flush to populate comedian.id

            for code in data["shortcodes"]:
                is_feat = (code == data["shortcodes"][0])
                video = Video(
                    comedian_id=comedian.id,
                    ig_shortcode=code,
                    is_featured=is_feat
                )
                db.session.add(video)

        db.session.commit()
        print("Database seeded successfully!")


if __name__ == '__main__':
    seed_database()
