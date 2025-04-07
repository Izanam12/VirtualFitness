export interface Worker {
    id: number;
    image: string;
    name: string;
    surname: string;
    email: string;
    role: string;
  }
  
  export const workers: Worker[] = [
    { id: 1, image: "/Imagenes/worker1.png", name: "Antonio", surname: "Ramírez", email: "antonio.ramirez@example.com", role: "admin" },
    { id: 2, image: "/Imagenes/worker2.png", name: "Beatriz", surname: "Fernández", email: "beatriz.fernandez@example.com", role: "worker" },
    { id: 3, image: "/Imagenes/worker3.png", name: "Diego", surname: "Martínez", email: "diego.martinez@example.com", role: "worker" },
    { id: 4, image: "/Imagenes/worker4.png", name: "Elena", surname: "Gómez", email: "elena.gomez@example.com", role: "admin" },
    { id: 5, image: "/Imagenes/worker5.png", name: "Fernando", surname: "López", email: "fernando.lopez@example.com", role: "worker" },
    { id: 6, image: "/Imagenes/worker6.png", name: "Gabriela", surname: "Sánchez", email: "gabriela.sanchez@example.com", role: "worker" },
    { id: 7, image: "/Imagenes/worker7.png", name: "Hugo", surname: "Díaz", email: "hugo.diaz@example.com", role: "admin" },
    { id: 8, image: "/Imagenes/worker8.png", name: "Isabel", surname: "Ruiz", email: "isabel.ruiz@example.com", role: "worker" },
    { id: 9, image: "/Imagenes/worker9.png", name: "Javier", surname: "Hernández", email: "javier.hernandez@example.com", role: "worker" },
    { id: 10, image: "/Imagenes/worker10.png", name: "Karina", surname: "Pérez", email: "karina.perez@example.com", role: "worker" }
  ];