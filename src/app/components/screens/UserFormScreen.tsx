import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, MapPin, CreditCard } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ProgressSteps } from '../ProgressSteps';

interface UserFormScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function UserFormScreen({ onNavigate, onBack }: UserFormScreenProps) {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    birthDate: '',
    birthPlace: '',
    cnib: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('document-upload');
  };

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
            <h2 className="text-white font-bold text-lg">Informations personnelles</h2>
            <p className="text-white/80 text-sm">Étape 1 sur 4</p>
          </div>
        </div>
        <ProgressSteps currentStep={1} totalSteps={4} />
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label htmlFor="lastName" className="text-gray-700 mb-2 block">
              Nom de famille
            </Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Entrez votre nom"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="h-14 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Label htmlFor="firstName" className="text-gray-700 mb-2 block">
              Prénom(s)
            </Label>
            <Input
              id="firstName"
              type="text"
              placeholder="Entrez votre prénom"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="h-14 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Label htmlFor="birthDate" className="text-gray-700 mb-2 block">
              Date de naissance
            </Label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="h-14 pl-12 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Label htmlFor="birthPlace" className="text-gray-700 mb-2 block">
              Lieu de naissance
            </Label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="birthPlace"
                type="text"
                placeholder="Ville, Province"
                value={formData.birthPlace}
                onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                className="h-14 pl-12 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Label htmlFor="cnib" className="text-gray-700 mb-2 block">
              Numéro CNIB / Passeport
            </Label>
            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="cnib"
                type="text"
                placeholder="Ex: B123456789"
                value={formData.cnib}
                onChange={(e) => setFormData({ ...formData, cnib: e.target.value })}
                className="h-14 pl-12 rounded-xl border-2 border-gray-200 focus:border-[#009E49] bg-gray-50"
                required
              />
            </div>
          </motion.div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-blue-50 rounded-xl p-4 border border-blue-100"
          >
            <p className="text-sm text-blue-800">
              <span className="font-semibold">ℹ️ Important :</span> Assurez-vous que 
              les informations correspondent exactement à vos documents officiels.
            </p>
          </motion.div>
        </form>
      </div>

      {/* Footer Button */}
      <div className="p-6 border-t bg-white">
        <Button
          onClick={handleSubmit}
          className="w-full h-14 bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white rounded-xl font-semibold"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
