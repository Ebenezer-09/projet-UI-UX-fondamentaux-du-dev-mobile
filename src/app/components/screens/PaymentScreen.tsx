import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Smartphone, CreditCard, Shield, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { ProgressSteps } from '../ProgressSteps';

interface PaymentScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function PaymentScreen({ onNavigate, onBack }: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const paymentMethods = [
    { id: 'orange', name: 'Orange Money', icon: '📱', color: 'from-orange-500 to-orange-600' },
    { id: 'moov', name: 'Moov Money', icon: '💳', color: 'from-blue-500 to-blue-600' },
    { id: 'coris', name: 'Coris Money', icon: '💰', color: 'from-green-500 to-green-600' },
  ];

  const handlePayment = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onNavigate('tracking');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="h-full bg-white flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center px-6"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Paiement réussi !
          </h2>
          <p className="text-gray-600">
            Votre demande a été enregistrée avec succès
          </p>
        </motion.div>
      </div>
    );
  }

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
            <h2 className="text-white font-bold text-lg">Paiement</h2>
            <p className="text-white/80 text-sm">Étape 3 sur 4</p>
          </div>
        </div>
        <ProgressSteps currentStep={3} totalSteps={4} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Amount Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#009E49] to-[#00803d] rounded-2xl p-6 mb-6 text-white"
        >
          <p className="text-white/80 text-sm mb-2">Montant à payer</p>
          <div className="flex items-end gap-2">
            <h1 className="text-5xl font-bold">750</h1>
            <p className="text-2xl font-semibold mb-1">FCFA</p>
          </div>
          <p className="text-white/80 text-sm mt-4">
            Frais de traitement du bulletin n°3
          </p>
        </motion.div>

        {/* Payment Methods */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-4">
            Choisissez votre mode de paiement
          </label>

          <div className="space-y-3">
            {paymentMethods.map((method, index) => (
              <motion.button
                key={method.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedMethod === method.id
                    ? 'border-[#009E49] bg-green-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-full flex items-center justify-center text-2xl`}>
                      {method.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{method.name}</p>
                      <p className="text-sm text-gray-500">Mobile Money</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === method.id
                      ? 'border-[#009E49] bg-[#009E49]'
                      : 'border-gray-300'
                  }`}>
                    {selectedMethod === method.id && (
                      <Check className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Security Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 rounded-xl p-4 border border-blue-100 flex items-start gap-3"
        >
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 font-semibold mb-1">
              Paiement sécurisé
            </p>
            <p className="text-sm text-blue-700">
              Vos informations de paiement sont cryptées et sécurisées. 
              Nous ne conservons pas vos données bancaires.
            </p>
          </div>
        </motion.div>

        {/* Transaction Details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-gray-50 rounded-xl p-4"
        >
          <p className="text-sm font-semibold text-gray-700 mb-3">
            Détails de la transaction
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Bulletin n°3</span>
              <span className="text-gray-900 font-medium">750 FCFA</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Frais de service</span>
              <span className="text-gray-900 font-medium">0 FCFA</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between">
              <span className="text-gray-900 font-semibold">Total</span>
              <span className="text-gray-900 font-bold">750 FCFA</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Button */}
      <div className="p-6 border-t bg-white">
        <Button
          onClick={handlePayment}
          disabled={!selectedMethod}
          className={`w-full h-14 rounded-xl font-semibold ${
            selectedMethod
              ? 'bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Procéder au paiement
        </Button>
      </div>
    </div>
  );
}
