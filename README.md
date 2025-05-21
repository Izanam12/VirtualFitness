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
    
    This will start the frontend app at: http://localhost:3000 and http://local_ip:3000

  2. Backend - proyecto-ws

    Make sure you have a database previously created and configured in your .env file.

    cd proyecto-ws
    php artisan migrate

    Uncomment the following line in php.ini extension=gd by removing the ";"

    php artisan storage:link
    
    php artisan serve --host=0.0.0.0  --port=8000

    The API will be available at: http://localhost:8000 and http://local_ip:8000
    
  3. Stripe - Webhook Initialization

    You must download the Stripe CLI fron this link: https://github.com/stripe/stripe-cli/releases/tag/v1.27.0

    Locate the file "stripe.exe" into a route like C:\stripe.exe
    
    Change your current directory to the route specified before and execute .\stripe listen --forward-to http://localhost:8000/api/stripe/webhook

    This will give you a secret token "whsec_5138..." that forwards Stripe events to your backend, you must change the key "STRIPE_WEBHOOK_SECRET" to that code.

    Once done, execute php artisan cache:clear and then start the server again with php artisan serve --host=0.0.0.0  --port=8000
    
  4. Mailpit - Email Development Environment

    Download the Mailpit executable from: https://github.com/axllent/mailpit/releases

    Locate the file "mailpit.exe" into a route like C:\mailpit.exe
    
    Run Mailpit from the console:

    .\mailpit.exe

    Access the email inbox at: http://localhost:8025
