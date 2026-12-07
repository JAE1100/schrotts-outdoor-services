# Schrott's Outdoor Services

## Project Overview

This project is based on the Schrott's Outdoor Services website.

The project includes the original business website and a separate REST API developed for a Software Engineering final project.

The REST API manages customer service quotes and demonstrates the main operations used in RESTful web services.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript
- Docker
- Pytest

## REST API Features

The backend supports the following operations:

| Method | Endpoint | Description |
|---|---|---|
| GET | /quotes | Retrieve all quotes |
| GET | /quotes/{id} | Retrieve a specific quote |
| POST | /quotes | Create a quote |
| PUT | /quotes/{id} | Replace a quote |
| PATCH | /quotes/{id} | Partially update a quote |
| DELETE | /quotes/{id} | Delete a quote |

## Database

The REST API uses SQLite to store quote information.

The database is automatically created when the backend starts.

## Running the Backend Locally

1. Install Python 3.
2. Open the project folder in VS Code.
3. Activate the virtual environment:
   python3 -m venv .venv
   source .venv/bin/activate

4. Install dependencies:

   python3 -m pip install -r backend/requirements.txt

5. Start the API:

   python3 backend/lambda_function.py

6. Open the API at:

   http://127.0.0.1:5000

## Running with Docker

Make sure Docker Desktop is running.

From the main project folder, execute:

docker compose up --build

The API will be available at:

http://127.0.0.1:5001

## Automated Testing

The project includes automated tests using Pytest.

Run the tests with:

python3 -m pytest backend/test_routes.py -v

The tests verify quote creation, retrieval, updating, and deletion.

## Project Structure

- backend/ - REST API source code and tests
- css/ - Website stylesheets
- js/ - Website JavaScript
- index.html - Main website page
- services.html - Services page
- reviews.html - Customer reviews
- contact.html - Contact page
- Dockerfile - Docker image configuration
- compose.yaml - Docker Compose configuration

## Important Note

The REST API created for this final project runs separately from the original AWS backend.

No changes to the live AWS backend or production website are required to run the local project.