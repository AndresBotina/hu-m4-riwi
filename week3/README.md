# StreamHub — Week 3 (Node.js + MongoDB)

## Overview
Welcome to the StreamHub data management system. This project is a modular Node.js application designed to handle movie and series data using MongoDB and the Mongoose ODM. It was built with a focus on clean architecture, readability, and efficient database operations.

## Key Features
- **Database Modeling**: Clear schemas for Users, Content, Ratings, and Lists.
- **CRUD Operations**: Comprehensive implementation of Create, Read, Update, and Delete operations.
- **Advanced Queries**: Usage of MongoDB operators like `$gt`, `$in`, and `$regex` for complex data filtering.
- **Performance Optimization**: Strategically placed indexes to ensure fast query response times.
- **Data Analysis**: Complex aggregation pipelines to generate metrics and insights from the data.

## Project Structure
- **config/**: Contains the database connection logic.
- **models/**: Houses the Mongoose schemas and models, defining our data structure.
- **scripts/**: 
    - `datos_iniciales.js`: A dedicated script to seed the database with test data.
    - `operaciones.js`: Contains the main logic for all database operations requested in the project requirements.
- **index.js**: The main entry point that orchestrates the execution of all tasks.
- **.env**: Local configuration for the MongoDB connection string.

## Requirements
- Node.js (v14 or higher)
- A running MongoDB instance (Local or Atlas)

## Getting Started

### 1. Installation
Install the required dependencies using npm:
```bash
npm install
```

### 2. Environment Setup
Ensure you have a `.env` file in the root directory with your MongoDB URI:
```text
MONGODB_URI=mongodb://localhost:27017/streamhub
```

### 3. Populating Data
To reset your database and load the initial test documents, run:
```bash
npm run datos
```

### 4. Running the Application
To execute the queries, updates, and aggregations, use the development script:
```bash
npm run dev
```

## About the Data
The project uses generic content names (`Pelicula 1`, `Serie 1`, etc.) to focus on demonstrating the robustness of the database logic and the accuracy of the queries and aggregations.
