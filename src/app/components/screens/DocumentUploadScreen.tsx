import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Upload, Camera, CheckCircle2, File } from 'lucide-react';
import { Button } from '../ui/button';
import { ProgressSteps } from '../ProgressSteps';

interface DocumentUploadScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function DocumentUploadScreen({ onNavigate, onBack }: DocumentUploadScreenProps) {
  const [uploads, setUploads] = useState({
    cnib: false,
    birthCertificate: false,
  });

  const handleFileUpload = (type: 'cnib' | 'birthCertificate') => {
    setUploads({ ...uploads, [type]: true });
  };

  const canContinue = uploads.cnib && uploads.birthCertificate;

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
            <h2 className="text-white font-bold text-lg">Pièces justificatives</h2>
            <p className="text-white/80 text-sm">Étape 2 sur 4</p>
          </div>
        </div>
        <ProgressSteps currentStep={2} totalSteps={4} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <p className="text-gray-600 text-sm mb-6">
          Téléversez les documents suivants pour compléter votre demande
        </p>

        {/* CNIB Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-3">
            Carte Nationale d'Identité (CNIB)
          </label>
          {uploads.cnib ? (
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <File className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-green-900">CNIB_scan.jpg</p>
                  <p className="text-sm text-green-600">Téléversé avec succès</p>
                </div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-700 font-medium mb-2">
                Téléverser votre CNIB
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Format accepté : JPG, PNG (Max 5MB)
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => handleFileUpload('cnib')}
                  className="px-4 py-2 bg-[#009E49] text-white rounded-lg hover:bg-[#00803d] transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Fichier
                </button>
                <button
                  onClick={() => handleFileUpload('cnib')}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Caméra
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Birth Certificate Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-3">
            Acte de naissance
          </label>
          {uploads.birthCertificate ? (
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <File className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-green-900">Acte_naissance.pdf</p>
                  <p className="text-sm text-green-600">Téléversé avec succès</p>
                </div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-700 font-medium mb-2">
                Téléverser l'acte de naissance
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Format accepté : PDF, JPG, PNG (Max 5MB)
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => handleFileUpload('birthCertificate')}
                  className="px-4 py-2 bg-[#009E49] text-white rounded-lg hover:bg-[#00803d] transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Fichier
                </button>
                <button
                  onClick={() => handleFileUpload('birthCertificate')}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Caméra
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-amber-50 rounded-xl p-4 border border-amber-100"
        >
          <p className="text-sm text-amber-800">
            <span className="font-semibold">⚠️ Attention :</span> Assurez-vous que 
            vos documents sont lisibles et que toutes les informations sont visibles.
          </p>
        </motion.div>
      </div>

      {/* Footer Button */}
      <div className="p-6 border-t bg-white">
        <Button
          onClick={() => canContinue && onNavigate('payment')}
          disabled={!canContinue}
          className={`w-full h-14 rounded-xl font-semibold ${
            canContinue
              ? 'bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
