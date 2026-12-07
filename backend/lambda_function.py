from flask import Flask, request, jsonify
import sqlite3
import os
import uuid
from datetime import datetime, timezone

app = Flask(__name__)

DATABASE = os.getenv("DATABASE", "quotes.db")


def connect_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def create_table():
    connection = connect_db()
    connection.execute("""
        CREATE TABLE IF NOT EXISTS quotes (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            service TEXT NOT NULL,
            details TEXT,
            status TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    connection.commit()
    connection.close()


@app.route("/quotes", methods=["POST"])
def create_quote():
    data = request.get_json()

    if not data:
        return jsonify({"error": "JSON data is required"}), 400

    required = ["name", "email", "phone", "service"]

    for field in required:
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    quote_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()

    connection = connect_db()
    connection.execute("""
        INSERT INTO quotes
        (id, name, email, phone, service, details, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        quote_id,
        data["name"],
        data["email"],
        data["phone"],
        data["service"],
        data.get("details", ""),
        "New",
        created_at
    ))
    connection.commit()
    connection.close()

    return jsonify({
        "message": "Quote created successfully",
        "id": quote_id
    }), 201


@app.route("/quotes", methods=["GET"])
def get_quotes():
    connection = connect_db()
    quotes = connection.execute(
        "SELECT * FROM quotes"
    ).fetchall()
    connection.close()

    return jsonify([dict(quote) for quote in quotes]), 200


@app.route("/quotes/<quote_id>", methods=["GET"])
def get_quote(quote_id):
    connection = connect_db()
    quote = connection.execute(
        "SELECT * FROM quotes WHERE id = ?",
        (quote_id,)
    ).fetchone()
    connection.close()

    if quote is None:
        return jsonify({"error": "Quote not found"}), 404

    return jsonify(dict(quote)), 200


@app.route("/quotes/<quote_id>", methods=["PUT"])
def replace_quote(quote_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "JSON data is required"}), 400

    required = ["name", "email", "phone", "service"]

    for field in required:
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    connection = connect_db()

    existing = connection.execute(
        "SELECT id FROM quotes WHERE id = ?",
        (quote_id,)
    ).fetchone()

    if existing is None:
        connection.close()
        return jsonify({"error": "Quote not found"}), 404

    connection.execute("""
        UPDATE quotes
        SET name = ?, email = ?, phone = ?, service = ?,
            details = ?, status = ?
        WHERE id = ?
    """, (
        data["name"],
        data["email"],
        data["phone"],
        data["service"],
        data.get("details", ""),
        data.get("status", "New"),
        quote_id
    ))

    connection.commit()
    connection.close()

    return jsonify({"message": "Quote replaced successfully"}), 200


@app.route("/quotes/<quote_id>", methods=["PATCH"])
def update_quote(quote_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "JSON data is required"}), 400

    allowed_fields = [
        "name", "email", "phone", "service", "details", "status"
    ]

    updates = {
        key: value
        for key, value in data.items()
        if key in allowed_fields
    }

    if not updates:
        return jsonify({"error": "No valid fields provided"}), 400

    connection = connect_db()

    existing = connection.execute(
        "SELECT id FROM quotes WHERE id = ?",
        (quote_id,)
    ).fetchone()

    if existing is None:
        connection.close()
        return jsonify({"error": "Quote not found"}), 404

    set_clause = ", ".join(
        f"{field} = ?" for field in updates
    )

    values = list(updates.values()) + [quote_id]

    connection.execute(
        f"UPDATE quotes SET {set_clause} WHERE id = ?",
        values
    )

    connection.commit()
    connection.close()

    return jsonify({"message": "Quote updated successfully"}), 200


@app.route("/quotes/<quote_id>", methods=["DELETE"])
def delete_quote(quote_id):
    connection = connect_db()

    result = connection.execute(
        "DELETE FROM quotes WHERE id = ?",
        (quote_id,)
    )

    connection.commit()
    connection.close()

    if result.rowcount == 0:
        return jsonify({"error": "Quote not found"}), 404

    return jsonify({"message": "Quote deleted successfully"}), 200


if __name__ == "__main__":
    create_table()
    app.run(host="0.0.0.0", port=5000, debug=True)