import React from 'react';
import { motion } from 'motion/react';
import { FilePlus, Search, FileText, HelpCircle, Scale, Shield } from 'lucide-react';
import { Button } from '../ui/button';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="h-full bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#009E49] to-[#00803d] pt-12 pb-24 px-6 rounded-b-[32px]">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white text-xl font-bold">E-Casier</h1>
              <p className="text-white/80 text-xs">Burkina Faso</p>
            </div>
          </div>
          <Shield className="w-8 h-8 text-[#FCD116]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-white text-2xl font-bold mb-2">
            Bonjour 👋
          </h2>
          <p className="text-white/90 text-sm">
            Obtenez votre bulletin n°3 en quelques minutes
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-16">
        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={() => onNavigate('user-form')}
            className="w-full h-auto py-6 bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <FilePlus className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg">Nouvelle demande</p>
                  <p className="text-white/80 text-xs font-normal">
                    Commencer ma demande de bulletin n°3
                  </p>
                </div>
              </div>
            </div>
          </Button>
        </motion.div>

        {/* Secondary Actions */}
        <div className="mt-6 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={() => onNavigate('tracking')}
              className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-900">Suivre ma demande</p>
                  <p className="text-gray-500 text-sm">
                    Vérifier l'état de traitement
                  </p>
                </div>
              </div>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => onNavigate('download')}
              className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-900">Mes documents</p>
                  <p className="text-gray-500 text-sm">
                    Télécharger mes bulletins
                  </p>
                </div>
              </div>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-amber-600" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-gray-900">Aide & Support</p>
                  <p className="text-gray-500 text-sm">
                    Questions fréquentes et assistance
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 mb-6 bg-gradient-to-r from-[#FCD116]/10 to-[#FCD116]/5 rounded-2xl p-4 border border-[#FCD116]/20"
        >
          <p className="text-sm text-gray-700">
            <span className="font-semibold">💡 Le saviez-vous ?</span> Votre bulletin n°3 est 
            généralement disponible dans un délai de 48 à 72 heures.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
