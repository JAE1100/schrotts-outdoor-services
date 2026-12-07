# Schrott's Outdoor Services REST API

## Description

This project is a REST API created for a Software Engineering final project. It manages customer service quotes for Schrott's Outdoor Services.

The API is built using Python, Flask, and SQLite.

## Technologies Used

- Python 3
- Flask
- SQLite
- Requests (for testing)

## Installation

1. Open the project folder in VS Code.
2. Activate the virtual environment:

   source .venv/bin/activate

3. Install the required packages:

   python3 -m pip install -r backend/requirements.txt

## Running the API

From the main project folder, run:

python3 backend/lambda_function.py

The API will be available at:

http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /quotes | Retrieve all quotes |
| GET | /quotes/{id} | Retrieve one quote |
| POST | /quotes | Create a new quote |
| PUT | /quotes/{id} | Replace an existing quote |
| PATCH | /quotes/{id} | Update part of a quote |
| DELETE | /quotes/{id} | Delete a quote |

## Database

The project uses SQLite to store quote information. The database is created automatically when the API starts.

## Testing

The project includes automated tests using pytest.

To run the automated tests, execute:

python3 -m pytest backend/test_routes.py -v

The tests verify:
- Creating and retrieving quotes
- Updating existing quotes
- Deleting quotes

The project also includes a manual API testing script:

backend/test_api.py

Run it with:

python3 backend/test_api.py

## Running with Docker

Docker Desktop must be installed and running.

From the main project folder, run:

docker compose up --build

The API will be available at:

http://127.0.0.1:5001

To stop the Docker container, press CTRL + C.

To run the project in the background:

docker compose up -d

To stop the background container:

docker compose down

## Project Safety

This is a separate local school project. It does not modify or connect to the live AWS website backend.