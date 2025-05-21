🏋️‍♂️ VirtualFitness - Sports Supplementation Web App

A web platform to manage the purchase and reservation of sports supplements, with secure authentication, email notifications, and Stripe payment integration.


🚀 Main Features

    🛒 Sports supplement catalog

    📅 Reservation system for services

    🔐 Authentication using Laravel Sanctum

    ✉️ Email notifications via Mailpit

    💳 Stripe integration for online payments

    👥 User dashboard with order and reservation history

📁 Project Structure
    
    /virtual-fitness    → Frontend (React, TypeScript)
    /proyecto-ws        → Backend (Laravel, PHP)

▶️ How to Run the Project

  1. Frontend - virtual-fitness
    
    cd virtual-fitness
    npm install
    npm run dev
    
    This will start the frontend app at: http://localhost:3000

  2. Backend - proyecto-ws

    Make sure you have a database previously created and configured in your .env file.

    cd proyecto-ws
    php artisan migrate
    php artisan serve

    The API will be available at: http://localhost:8000
    
  3. Stripe - Webhook Initialization

    You must have the Stripe CLI installed. Run the following command:

    stripe listen --forward-to http://localhost:8000/api/stripe/webhook

    This will forward Stripe events to your backend.
    
  4. Mailpit - Email Development Environment

    Download the Mailpit executable from: https://github.com/axllent/mailpit/releases

    Run Mailpit from the console:

    .\mailpit.exe

    Access the email inbox at: http://localhost:8025
