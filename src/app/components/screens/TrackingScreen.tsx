import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Clock, Package, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ProgressSteps } from '../ProgressSteps';

interface TrackingScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
  fromPayment?: boolean;
}

export function TrackingScreen({ onNavigate, onBack, fromPayment = false }: TrackingScreenProps) {
  const trackingNumber = "BF2026-001234";
  
  const statusSteps = [
    {
      id: 1,
      title: 'Demande soumise',
      description: 'Votre demande a été reçue avec succès',
      date: '11 Jan 2026, 10:30',
      status: 'completed',
      icon: CheckCircle2,
    },
    {
      id: 2,
      title: 'En cours de traitement',
      description: 'Vérification des documents et informations',
      date: '11 Jan 2026, 14:15',
      status: 'in-progress',
      icon: Clock,
    },
    {
      id: 3,
      title: 'Document disponible',
      description: 'Votre bulletin est prêt pour téléchargement',
      date: 'En attente',
      status: 'pending',
      icon: Package,
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#009E49] to-[#00803d] pt-4 pb-6 px-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-white font-bold text-lg">Suivi de demande</h2>
            {fromPayment && <p className="text-white/80 text-sm">Étape 4 sur 4</p>}
          </div>
        </div>
        {fromPayment && <ProgressSteps currentStep={4} totalSteps={4} />}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Search Bar */}
        {!fromPayment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Entrez votre numéro de suivi"
                defaultValue={trackingNumber}
                className="h-14 pl-12 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
              />
            </div>
          </motion.div>
        )}

        {/* Tracking Number Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#009E49] to-[#00803d] rounded-2xl p-6 mb-6 text-white"
        >
          <p className="text-white/80 text-sm mb-2">Numéro de suivi</p>
          <h2 className="text-2xl font-bold mb-4">{trackingNumber}</h2>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
              <p className="text-xs font-medium">En cours de traitement</p>
            </div>
          </div>
        </motion.div>

        {/* Status Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h3 className="text-gray-900 font-semibold mb-4">État d'avancement</h3>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
            
            <div className="space-y-6">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="relative flex gap-4"
                  >
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                        step.status === 'completed'
                          ? 'bg-green-500 text-white'
                          : step.status === 'in-progress'
                          ? 'bg-blue-500 text-white animate-pulse'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-6">
                      <div className={`bg-white rounded-xl border-2 p-4 ${
                        step.status === 'in-progress'
                          ? 'border-blue-200 bg-blue-50'
                          : step.status === 'completed'
                          ? 'border-green-200 bg-green-50'
                          : 'border-gray-200'
                      }`}>
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{step.title}</h4>
                          {step.status === 'in-progress' && (
                            <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                              En cours
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {step.description}
                        </p>
                        <p className="text-xs text-gray-500">{step.date}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Estimated Time */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-amber-50 rounded-xl p-4 border border-amber-100"
        >
          <p className="text-sm text-amber-800">
            <span className="font-semibold">⏱️ Délai estimé :</span> Votre bulletin 
            sera généralement disponible dans un délai de 48 à 72 heures.
          </p>
        </motion.div>
      </div>

      {/* Footer Button */}
      <div className="p-6 border-t bg-white">
        <Button
          onClick={() => onNavigate('home')}
          className="w-full h-14 bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white rounded-xl font-semibold"
        >
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}
