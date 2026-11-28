import os
import psycopg2
import psycopg2.extras
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


def get_db():
    return psycopg2.connect(os.environ["DATABASE_URL"])


def init_db():
    """Create tables and starter data from schema.sql."""
    with open("schema.sql") as f:
        sql = f.read()
    conn = get_db()
    with conn, conn.cursor() as cur:
        cur.execute(sql)
    conn.close()


if os.environ.get("DATABASE_URL"):
    init_db()


# ---------- Pages ----------
@app.route("/")
def home():
    return render_template("index.html")


@app.route("/services")
def services():
    return render_template("services.html")


@app.route("/about")
def about():
    return render_template("about.html")


# ---------- API ----------
@app.route("/api/projects")
def projects():
    conn = get_db()
    with conn, conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
        cur.execute("SELECT title, description, link FROM projects ORDER BY id")
        rows = cur.fetchall()
    conn.close()
    return jsonify(rows)


@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or "@" not in email or not message:
        return jsonify({"ok": False, "error": "Please fill in all fields."}), 400

    conn = get_db()
    with conn, conn.cursor() as cur:
        cur.execute(
            "INSERT INTO messages (name, email, message) VALUES (%s, %s, %s)",
            (name, email, message),
        )
    conn.close()
    return jsonify({"ok": True})


@app.route("/api/subscribe", methods=["POST"])
def subscribe():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip()

    if "@" not in email:
        return jsonify({"ok": False, "error": "Enter a valid email."}), 400

    conn = get_db()
    with conn, conn.cursor() as cur:
        cur.execute(
            "INSERT INTO subscribers (email) VALUES (%s) ON CONFLICT DO NOTHING",
            (email,),
        )
    conn.close()
    return jsonify({"ok": True})


if __name__ == "__main__":
    app.run(debug=True)
