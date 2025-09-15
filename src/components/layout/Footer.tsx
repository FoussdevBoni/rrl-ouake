// src/components/layout/Footer.tsx
import { MapPin, Phone, Mail, Newspaper, Radio, Megaphone } from "lucide-react";

export const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-white py-10 mt-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Bloc Présentation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">RRL Ouaké</h3>
          <p className="text-sm text-gray-400">
            Radio Rurale Locale de Ouaké – votre source d’actualités locales, de débats et d’initiatives communautaires.
          </p>
        </div>

        {/* Bloc Liens rapides */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Liens utiles</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <Newspaper className="w-4 h-4" />
              <a href="/categorie/tous" className="hover:underline">Actualités</a>
            </li>
            <li className="flex items-center gap-2">
              <Radio className="w-4 h-4" />
              <a href="/#" className="hover:underline">Émissions</a>
            </li>
            <li className="flex items-center gap-2">
              <Megaphone className="w-4 h-4" />
              <a href="/annonces" className="hover:underline">Annonces</a>
            </li>
          </ul>
        </div>

        {/* Bloc Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Ouaké, Bénin</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+229 XX XX XX XX</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>contact@rrl-ouake.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-left text-sm text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} RRL Ouaké. Tous droits réservés.
        </p>
      </div>
    </div>
  </footer>
);
