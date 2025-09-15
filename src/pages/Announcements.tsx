import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ArrowLeft, Calendar, AlertTriangle, Megaphone, ChevronRight } from 'lucide-react';
import { formatDate } from '../utils/date';
import { useNavigate } from 'react-router-dom';
import { useAnnouncements } from '../hooks/useAnnouncements';
import Loader from '../components/ui/Loader';

export const Announcements = () => {
  const {announcements , loading} = useAnnouncements()
  const navigate = useNavigate()

  const navigateTo = (path: string) => {
    navigate(path)
  };

  if (!announcements || loading) {
    return (
       <Loader />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header avec bouton retour et titre */}
        <div className="mb-12">
          <button 
            onClick={() => navigateTo('/')}
            className="group flex items-center space-x-3 mb-8 px-4 py-3 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300"
          >
            <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <ArrowLeft className="w-4 h-4 text-blue-600 group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
              Retour à l'accueil
            </span>
          </button>

          {/* Hero Section */}
          <div className="bg-white rounded-2xl p-6 md:p-12 shadow-lg border border-gray-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
                <Megaphone className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Toutes les annonces</h1>
              <p className="text-gray-600 text-base md:text-lg">Informations importantes de votre commune</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium">{announcements.length} annonces disponibles</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500 bg-gray-100 px-4 py-2 rounded-full">
                <Calendar className="w-4 h-4" />
                <span>Mise à jour en temps réel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Liste des annonces */}
        <div className="space-y-6">
          {announcements.map((announcement, index) => (
            <div
              key={announcement.id}
              className="group animate-in fade-in slide-in-from-bottom duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card
                onClick={() => navigateTo(`/annonce/${announcement.slug}`)}
                className="bg-white border border-gray-200 shadow-lg hover:shadow-xl hover:border-gray-300 transition-all duration-300 cursor-pointer rounded-xl overflow-hidden group-hover:scale-[1.02] group-hover:-translate-y-1"
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-4">
                      
                      {/* Header avec badge et meta */}
                      <div className="flex flex-wrap items-center gap-3">
                        {announcement.acf?.is_important && (
                          <Badge variant="important" className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Important
                          </Badge>
                        )}
                        
                        <div className="flex items-center space-x-2 bg-gray-100 text-gray-600 px-3 py-2 rounded-full">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            Publié le {formatDate(announcement.date)}
                          </span>
                        </div>
                      </div>

                      {/* Titre */}
                      <h2 
                        className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-red-600 transition-colors leading-tight"
                        dangerouslySetInnerHTML={{ __html: announcement.title.rendered }}
                      />
                      
                      {/* Extrait */}
                      <div 
                        className="text-gray-600 leading-relaxed line-clamp-3"
                        dangerouslySetInnerHTML={{ __html: announcement.excerpt.rendered }}
                      />

                      {/* Footer avec CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-500">
                          Cliquez pour lire la suite
                        </div>
                        <div className="flex items-center space-x-2 text-red-600 font-semibold">
                          <span>Lire plus</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Indicateur visuel sur le côté */}
                <div className={`w-1 h-full absolute left-0 top-0 transition-all duration-300 ${
                  announcement.acf?.is_important 
                    ? 'bg-red-600' 
                    : 'bg-red-600 opacity-0 group-hover:opacity-100'
                }`}></div>
              </Card>
            </div>
          ))}
        </div>

        {/* État vide stylisé */}
        {announcements.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Megaphone className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Aucune annonce disponible</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              Il n'y a actuellement aucune annonce publiée. Revenez plus tard pour voir les dernières informations.
            </p>
            <button 
              onClick={() => navigateTo('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-300 font-semibold"
            >
              Retour à l'accueil
            </button>
          </div>
        )}

      
      </div>
    </div>
  );
};