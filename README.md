# Schrott's Outdoor Services

## Project Description

This project is a website developed for Schrott's Outdoor Services, LLC, a landscaping and outdoor services business serving the Pittsburgh area.

The website allows customers to:
- View company information.
- Browse available services.
- Read customer reviews.
- Submit quote requests through a contact form.

The website is available at https://www.schrotts.com.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- AWS API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon SES

## Project Structure

The project is organized into separate files and folders for the website's pages, styling, and JavaScript functionality.

## How to Run the Website

1. Download or clone this GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using a local development server, such as the Live Server extension.
4. The website will open in your browser.

## Backend Information

The backend uses AWS services to process customer quote requests.

When a customer submits the contact form, JavaScript sends a request to AWS API Gateway. API Gateway forwards the request to an AWS Lambda function, which processes the information and stores the quote in Amazon DynamoDB.

Amazon SES is used to send email notifications about new quote submissions.

## API Information

The backend currently supports customer quote submissions through an HTTP POST request.

Additional API operations and testing documentation will be included as the backend is expanded.

## Testing

The website can be opened in a browser and tested by navigating through its pages and submitting a test quote request.

The backend can be tested using Postman.

## Live Website

https://www.schrotts.com
