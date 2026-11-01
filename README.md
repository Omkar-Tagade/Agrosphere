# Agrosphere – Personalized Scheme Navigator for Farmers

An AI-driven government scheme recommendation system designed to help farmers discover agricultural schemes based on their profiles and eligibility criteria.

## Features
- Farmer registration and profile management.
- Government scheme data storage and retrieval.
- Farmer-profile-based scheme recommendations.
- Scheme filtering and retrieval through REST APIs.
- Eligibility-based recommendation workflows.
- K-Means clustering for recommendation processing.
- Logistic Regression for eligibility prediction.
- Integration of Python ML components with Spring Boot.
- React-based user interface.

## Tech Stack
- Java
- Spring Boot
- Python
- React.js
- MySQL
- scikit-learn
- K-Means Clustering
- Logistic Regression
- REST APIs
- Swagger/OpenAPI

## Machine Learning
- K-Means clustering for identifying patterns in farmer/scheme data.
- Logistic Regression for eligibility prediction.
- Both models tested together and integrated with Spring Boot.

## Architecture
React Frontend → Spring Boot Backend → MySQL Database
                                      ↓
                               Python ML Service
