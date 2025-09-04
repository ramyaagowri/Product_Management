Product Management

Microservice Architecture :
Totally 4 Services
-> Authentication Service - Api gateway
-> Catalog and Inventory Service
-> Order Service - Kafka Event emit
-> Notifier Service - Web sockets

Setup requirements :

# Docker Desktop with redis and Kafka running

# Pg admin - Data visualization

# Postman - API Testing

# Script starting command - npm run dev - for all the services

#################### Authentication Routes ####################

# Register User

POST "localhost:3000/auth/register"
Body : {"email": "dhivya@example.com","password": "test123"}

# Login User

POST : "localhost:3000/auth/login"
Body :{"email": "dhivya@example.com","password": "test123"}

# Refresh Token

POST : "localhost:3000/auth/refresh"
Body :{"refreshToken" : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjNmY5MWI2Yi05MDhjLTQ0M2YtOGQ4My1jYzEzYjQ5MWVkZTEiLCJpYXQiOjE3NTY5NjUzNjYsImV4cCI6MTc1NzU3MDE2Nn0.LucJa6rHxwqDsrmKyyhujfkAnm-873EMFn4sFUfYxkM"}

# Logout

POST : "localhost:3000/auth/logout"
Body : {"refreshToken" :"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxNTM2MjdiNC1hYjRiLTRjOTUtYmRkYi1hMTRmNjY1YTg0MzEiLCJpYXQiOjE3NTY5MTk0ODksImV4cCI6MTc1NzUyNDI4OX0.Eu0MbAI6keOuYpKV5vPNpd_ci6X_7nGYBOJ6Pmbn2AY"}

#################### Inventory and Catalogue Routes ####################

# Get Products

GET : "http://localhost:3001/inventory/products"
Bearer Token :"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjNmY5MWI2Yi05MDhjLTQ0M2YtOGQ4My1jYzEzYjQ5MWVkZTEiLCJpYXQiOjE3NTY5NjI0ODgsImV4cCI6MTc1Njk2MzM4OH0.CuaMZBVK7lo69ERthKRmddFllUag5IvR9osbnETTSBI"

# Add Products

POST : "http://localhost:3001/inventory/products"
Body : {
"name" : "Clock",
"description" :"Rikon",
"price" : 150,
"quantity" : 30
}

# Update Stock

PUT : "http://localhost:3001/inventory/stock/:productId" //Ex : "be0a0b85-afe2-42e4-982d-885f950d9f10"
Body : {"quantity" : 5}

#################### Order Routes ####################

# Place an Order

POST : "http://localhost:3002/order"
Bearer Token :"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjNmY5MWI2Yi05MDhjLTQ0M2YtOGQ4My1jYzEzYjQ5MWVkZTEiLCJpYXQiOjE3NTY5NzUyODUsImV4cCI6MTc1Njk3NjE4NX0.IjavZ3Z4BYZIMB8fGDuSyl0pTSyykVZSqZ14P68cKt4"
Body : {
"items" :[
{"product_id":"be0a0b85-afe2-42e4-982d-885f950d9f10" ,
"quantity": 10,
"price": "1500.00"},
{
"product_id":"75a15837-727d-4d03-baea-640d124db835" ,
"quantity": 5,
"price": "15000.00"
}
]
}

#################### Notifier Route ####################

# Check Notifier

GET "http://localhost:3004"
Bearer Token : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjNmY5MWI2Yi05MDhjLTQ0M2YtOGQ4My1jYzEzYjQ5MWVkZTEiLCJpYXQiOjE3NTY5NzM0NTgsImV4cCI6MTc1Njk3NDM1OH0.834Uwwi5AAJEU8ZH0pV1gTNrYE1mPh30AbzMN9WEBiE"
