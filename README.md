# Assignment 2 – Personal Portfolio Management System

**Student:** Iliyas Kalmen  
**Group:** SE-2514 
**Course:** Web Technologies 2  

## 1. Objective

The goal of this assignment was to build a backend application using Node.js and Express.js and learn how MVC architecture, routing and middleware work.

## 2. Project Setup

I initialized the project using npm and installed Express to create the server.


## 3. MVC Structure

I organized the project into separate folders for models, controllers, routes and middleware to make the code easier to understand and maintain.

![alt text](image.png)
## 4. Express Server

I created an Express server running on port 3000 and configured express.json() to handle incoming JSON data.

![alt text](image-1.png)
## 5. Profile Model

I used a JavaScript array to store profiles and created functions to add, retrieve, update and delete them. Each new profile receives an automatic ID.

![alt text](image-2.png)
## 6. Profile Controller

I created controller functions to process requests, communicate with the model and return JSON responses with appropriate HTTP status codes.

![alt text](image-3.png)
## 7. Routes

I used express.Router() to organize the API endpoints and connect them to their controller functions.

![alt text](image-4.png)

## 8. Validation Middleware

I created middleware to check required fields and email format before creating or updating a profile.

![alt text](image-5.png)
## 9. Error Handling

I implemented error handling for invalid requests, missing resources and unexpected server errors using HTTP status codes 400, 404 and 500.

![alt text](image-6.png)
## 10. Postman Testing

I tested the API using Postman with both valid and invalid requests to check the responses and status codes.

### Test 1 – GET All Profiles (200 OK)

The server returned both existing profiles.

![alt text](image-7.png)
### Test 2 – GET Profile by ID (200 OK)

I retrieved the profile with ID 1.

![alt text](image-8.png)

### Test 3 – POST Create Profile (201 Created)

I created a new profile that automatically received ID 3.

![alt text](image-9.png)
### Test 4 – PUT Update Profile (200 OK)

I updated the professional title and biography of profile 3.

![alt text](image-10.png)
### Test 5 – DELETE Profile (200 OK)

I successfully deleted the profile with ID 3.

![alt text](image-11.png)
### Test 6 – Nonexistent Profile (404 Not Found)

I tried to retrieve the deleted profile to confirm that it no longer existed.

![alt text](image-12.png)
### Test 7 – Missing Fields (400 Bad Request)

I submitted incomplete profile information, and the middleware rejected the request.

![alt text](image-13.png)
### Test 8 – Invalid Email (400 Bad Request)

I entered an incorrect email address to test email validation.

![alt text](image-14.png)
### Test 9 – Unknown Route (404 Not Found)

I requested an endpoint that does not exist and received an error message.

![alt text](image-15.png)
### Test 10 – Malformed JSON (400 Bad Request)

I intentionally sent incorrectly formatted JSON to test the error handler.
![alt text](image-16.png)

## 11. How to Run


The API is available at http://localhost:3000/api/profiles.

## 12. Conclusion

During this assignment, I learned how to build a REST API using Express.js and organize my code using MVC architecture. Testing different requests in Postman helped me understand how HTTP methods, validation and error handling work together.