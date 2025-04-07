import { Facebook, Instagram, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="text-white py-10 text-center">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 justify-center text-center">
        {/* Información de contacto */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-4 text-red-500">Contacto</h3>
          <p className="text-white">Dirección: Carrer Rosselló, 64, 08830 Sant Boi de Llobregat, Barcelona</p>
          <p className="mt-2 flex items-center justify-center gap-2 text-white"><Phone className="w-5 h-5 text-red-500" /> 678 98 82 21</p>
        </div>

        {/* Horario */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-4 text-red-500">Horario</h3>
          <ul className="text-gray-300">
            <li>Martes - Viernes: 9:30–14:00, 17:00–20:00</li>
            <li>Sábado: 9:30–14:00</li>
            <li>Domingo: Cerrado</li>
            <li>Lunes: 17:00–20:00</li>
          </ul>
        </div>

        {/* Redes Sociales */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold mb-4 text-red-500">Síguenos</h3>
          <div className="flex gap-4 justify-center">
            <a href="https://www.facebook.com/VirtualFitnessNutricionSantboi/" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition text-white">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="https://www.instagram.com/virtual.fitness2024/" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition text-white">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-10 border-t border-red-500 pt-4 text-gray-300">
        <p>&copy; {new Date().getFullYear()} Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;