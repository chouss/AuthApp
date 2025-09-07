## 🔐 Authentication with Spring Security & JWT

The application uses **Spring Security** to handle authentication and authorization.  
Users log in with their credentials, and upon successful authentication, the backend generates a **JWT (JSON Web Token)**.  

This token is included in every subsequent request (`Authorization: Bearer <token>`), ensuring that only authenticated users can access protected resources.  
Spring Security validates the token on each request, enabling a stateless and secure communication between client and server.

![login](logIn.png)

# feel free to use my code 