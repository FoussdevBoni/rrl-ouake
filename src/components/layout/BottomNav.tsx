import { Globe, Home, Megaphone } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router'

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const isActive = (path: string) => location.pathname === path
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex items-center justify-around">
        <button 
          onClick={() => navigate("/")} 
          className={`flex flex-col items-center space-y-1 transition-colors p-2 ${
            isActive('/') ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className={`text-xs ${isActive('/') ? 'font-medium' : ''}`}>Accueil</span>
        </button>
        
        <button 
          onClick={() => navigate("/annonces")} 
          className={`flex flex-col items-center space-y-1 transition-colors p-2 ${
            isActive('/annonces') ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
          }`}
        >
          <Megaphone className="w-5 h-5" />
          <span className={`text-xs ${isActive('/annonces') ? 'font-medium' : ''}`}>Annonces</span>
        </button>
       
        <button 
          onClick={() => navigate("/categorie/tous")} 
          className={`flex flex-col items-center space-y-1 transition-colors p-2 ${
            location.pathname.startsWith('/categorie') || location.pathname.startsWith('/article') 
              ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
          }`}
        >
          <Globe className="w-5 h-5" />
          <span className={`text-xs ${
            location.pathname.startsWith('/categorie') || location.pathname.startsWith('/article') 
              ? 'font-medium' : ''
          }`}>Actualités</span>
        </button>
      </div>
    </div>
  )
}