export interface Client {
    id: number;
    image: string;
    name: string;
    surname: string;
    email: string;
    password: string;
  }
  
  export const clients: Client[] = [
    { id: 1, image: "/Imagenes/client1.png", name: "Juan", surname: "Pérez", email: "juan.perez@example.com", password: "hashedpassword1" },
    { id: 2, image: "/Imagenes/client2.png", name: "María", surname: "López", email: "maria.lopez@example.com", password: "hashedpassword2" },
    { id: 3, image: "/Imagenes/client3.png", name: "Carlos", surname: "González", email: "carlos.gonzalez@example.com", password: "hashedpassword3" },
    { id: 4, image: "/Imagenes/client4.png", name: "Ana", surname: "Martínez", email: "ana.martinez@example.com", password: "hashedpassword4" },
    { id: 5, image: "/Imagenes/client5.png", name: "Luis", surname: "Fernández", email: "luis.fernandez@example.com", password: "hashedpassword5" },
    { id: 6, image: "/Imagenes/client6.png", name: "Laura", surname: "Gómez", email: "laura.gomez@example.com", password: "hashedpassword6" },
    { id: 7, image: "/Imagenes/client7.png", name: "Pedro", surname: "Díaz", email: "pedro.diaz@example.com", password: "hashedpassword7" },
    { id: 8, image: "/Imagenes/client8.png", name: "Carmen", surname: "Ruiz", email: "carmen.ruiz@example.com", password: "hashedpassword8" },
    { id: 9, image: "/Imagenes/client9.png", name: "Javier", surname: "Hernández", email: "javier.hernandez@example.com", password: "hashedpassword9" },
    { id: 10, image: "/Imagenes/client10.png", name: "Elena", surname: "Sánchez", email: "elena.sanchez@example.com", password: "hashedpassword10" }
  ];
  