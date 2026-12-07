import requests

BASE_URL = "http://127.0.0.1:5000"


# Test creating a quote
quote = {
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "555-123-4567",
    "service": "Lawn Care",
    "details": "Test quote for the school project"
}

response = requests.post(
    f"{BASE_URL}/quotes",
    json=quote
)

print("POST Status:", response.status_code)
print("POST Response:", response.json())

# Test replacing an existing quote
quote_id = response.json()["id"]

updated_quote = {
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "555-987-6543",
    "service": "Landscaping",
    "details": "Updated test quote",
    "status": "In Progress"
}

put_response = requests.put(
    f"{BASE_URL}/quotes/{quote_id}",
    json=updated_quote
)

print("PUT Status:", put_response.status_code)
print("PUT Response:", put_response.json())

# Test updating only part of a quote
patch_response = requests.patch(
    f"{BASE_URL}/quotes/{quote_id}",
    json={"status": "Completed"}
)

print("PATCH Status:", patch_response.status_code)
print("PATCH Response:", patch_response.json())

# Test deleting a quote
delete_response = requests.delete(
    f"{BASE_URL}/quotes/{quote_id}"
)

print("DELETE Status:", delete_response.status_code)
print("DELETE Response:", delete_response.json())