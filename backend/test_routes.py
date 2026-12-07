import pytest
import lambda_function as api


@pytest.fixture
def client(tmp_path):
    api.DATABASE = str(tmp_path / "test.db")
    api.create_table()

    return api.app.test_client()


def test_create_and_get_quote(client):
    quote = {
        "name": "John Smith",
        "email": "john@example.com",
        "phone": "555-123-4567",
        "service": "Lawn Care"
    }

    response = client.post("/quotes", json=quote)
    assert response.status_code == 201

    quote_id = response.json["id"]

    response = client.get("/quotes/" + quote_id)
    assert response.status_code == 200
    assert response.json["name"] == "John Smith"


def test_update_quote(client):
    quote = {
        "name": "John Smith",
        "email": "john@example.com",
        "phone": "555-123-4567",
        "service": "Lawn Care"
    }

    response = client.post("/quotes", json=quote)
    quote_id = response.json["id"]

    response = client.patch(
        "/quotes/" + quote_id,
        json={"status": "Completed"}
    )

    assert response.status_code == 200

    response = client.get("/quotes/" + quote_id)
    assert response.json["status"] == "Completed"


def test_delete_quote(client):
    quote = {
        "name": "John Smith",
        "email": "john@example.com",
        "phone": "555-123-4567",
        "service": "Lawn Care"
    }

    response = client.post("/quotes", json=quote)
    quote_id = response.json["id"]

    response = client.delete("/quotes/" + quote_id)
    assert response.status_code == 200

    response = client.get("/quotes/" + quote_id)
    assert response.status_code == 404