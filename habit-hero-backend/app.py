from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from datetime import datetime

app = Flask(__name__)
CORS(app)

DB_NAME = "database.db"

# ---------- Database Setup ----------
def init_db():
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    # Users table
    c.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )
    """)
    # Habits table
    c.execute("""
    CREATE TABLE IF NOT EXISTS habits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        frequency TEXT NOT NULL,
        category TEXT NOT NULL,
        start_date TEXT NOT NULL,
        streak INTEGER DEFAULT 0,
        checkins TEXT DEFAULT '',
        FOREIGN KEY(user_id) REFERENCES users(id)
    )
    """)
    conn.commit()
    conn.close()

init_db()

# ---------- User Routes ----------
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    try:
        c.execute("INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
                  (username, email, password))
        conn.commit()
        user_id = c.lastrowid
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Email already exists"}), 400

    conn.close()
    return jsonify({"message": "Registration successful", "user_id": user_id})

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("SELECT id, username FROM users WHERE email=? AND password=?", (email, password))
    user = c.fetchone()
    conn.close()

    if user:
        return jsonify({"message": "Login successful", "user_id": user[0], "username": user[1]})
    else:
        return jsonify({"error": "Invalid email or password"}), 401

# ---------- Habit Routes ----------
@app.route("/habits/<int:user_id>", methods=["GET"])
def get_habits(user_id):
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("SELECT id, name, frequency, category, start_date, streak, checkins FROM habits WHERE user_id=?", (user_id,))
    rows = c.fetchall()
    conn.close()

    habits = []
    for row in rows:
        habits.append({
            "id": row[0],
            "name": row[1],
            "frequency": row[2],
            "category": row[3],
            "startDate": row[4],
            "streak": row[5],
            "checkIns": row[6].split(",") if row[6] else []
        })
    return jsonify(habits)

@app.route("/habit/<int:user_id>", methods=["POST"])
def add_habit(user_id):
    data = request.json
    name = data.get("name")
    frequency = data.get("frequency", "daily")
    category = data.get("category", "health")
    start_date = data.get("startDate")

    if not name or not start_date:
        return jsonify({"error": "Name and startDate are required"}), 400

    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute(
        "INSERT INTO habits (user_id, name, frequency, category, start_date) VALUES (?, ?, ?, ?, ?)",
        (user_id, name, frequency, category, start_date)
    )
    conn.commit()
    habit_id = c.lastrowid
    conn.close()

    return jsonify({"message": "Habit added", "habit_id": habit_id})

@app.route("/habit/<int:habit_id>", methods=["PUT"])
def update_habit(habit_id):
    data = request.json
    name = data.get("name")
    frequency = data.get("frequency")
    category = data.get("category")
    start_date = data.get("startDate")
    streak = data.get("streak", 0)
    checkIns = ",".join(data.get("checkIns", []))

    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("""
        UPDATE habits SET name=?, frequency=?, category=?, start_date=?, streak=?, checkins=?
        WHERE id=?
    """, (name, frequency, category, start_date, streak, checkIns, habit_id))
    conn.commit()
    conn.close()
    return jsonify({"message": "Habit updated"})

@app.route("/habit/<int:habit_id>", methods=["DELETE"])
def delete_habit(habit_id):
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("DELETE FROM habits WHERE id=?", (habit_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Habit deleted"})

# ---------- Habit Check-In ----------
@app.route("/habit/checkin/<int:habit_id>", methods=["POST"])
def checkin_habit(habit_id):
    today = datetime.now().strftime("%Y-%m-%d")
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute("SELECT checkins FROM habits WHERE id=?", (habit_id,))
    row = c.fetchone()
    if not row:
        conn.close()
        return jsonify({"error": "Habit not found"}), 404

    checkins = row[0].split(",") if row[0] else []
    if today not in checkins:
        checkins.append(today)
    streak = len(checkins)
    c.execute("UPDATE habits SET checkins=?, streak=? WHERE id=?", (",".join(checkins), streak, habit_id))
    conn.commit()
    conn.close()
    return jsonify({"message": "Checked in", "streak": streak})

# ---------- Run Server ----------
if __name__ == "__main__":
    app.run(debug=True)
