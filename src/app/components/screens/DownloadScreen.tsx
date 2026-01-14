import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, Share2, FileText, Eye, Calendar, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';

interface DownloadScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function DownloadScreen({ onNavigate, onBack }: DownloadScreenProps) {
  const documents = [
    {
      id: 1,
      name: 'Bulletin n°3 - Janvier 2026',
      date: '11 Janvier 2026',
      size: '245 KB',
      reference: 'BF2026-001234',
      status: 'available',
    },
    {
      id: 2,
      name: 'Bulletin n°3 - Décembre 2025',
      date: '15 Décembre 2025',
      size: '238 KB',
      reference: 'BF2025-009876',
      status: 'available',
    },
  ];

  const handleDownload = (docId: number) => {
    // Simulate download
    console.log('Downloading document:', docId);
  };

  const handleShare = (docId: number) => {
    // Simulate share
    console.log('Sharing document:', docId);
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#009E49] to-[#00803d] pt-4 pb-8 px-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-white font-bold text-lg">Mes documents</h2>
            <p className="text-white/80 text-sm">Bulletins disponibles</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 -mt-4">
        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Documents disponibles</p>
              <h3 className="text-3xl font-bold text-gray-900">{documents.length}</h3>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-[#009E49] to-[#00803d] rounded-full flex items-center justify-center">
              <FileText className="w-7 h-7 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Documents List */}
        <div className="mb-6">
          <h3 className="text-gray-900 font-semibold mb-4">Bulletins récents</h3>
          
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-[#009E49] transition-colors"
              >
                {/* PDF Preview */}
                <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YzZjRmNiIvPgogIDxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2UyZThmMCIgcng9IjIiLz4KICA8cmVjdCB4PSIyMCIgeT0iNTAiIHdpZHRoPSIxMjAiIGhlaWdodD0iMTAiIGZpbGw9IiNlMmU4ZjAiIHJ4PSIyIi8+CiAgPHJlY3QgeD0iMjAiIHk9IjcwIiB3aWR0aD0iMTQwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTJlOGYwIiByeD0iMiIvPgogIDxyZWN0IHg9IjIwIiB5PSI5MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2UyZThmMCIgcng9IjIiLz4KPC9zdmc+')] opacity-50" />
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <FileText className="w-8 h-8 text-red-600" />
                    </div>
                    <p className="text-gray-600 text-sm font-medium">PDF Document</p>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white text-xs rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Disponible
                  </div>
                </div>

                {/* Document Info */}
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{doc.name}</h4>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {doc.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {doc.size}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-2 mb-4">
                    <p className="text-xs text-gray-600">
                      Réf: <span className="font-mono font-semibold text-gray-900">{doc.reference}</span>
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownload(doc.id)}
                      className="flex-1 h-10 bg-gradient-to-r from-[#009E49] to-[#00803d] hover:from-[#00803d] hover:to-[#006633] text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all"
                    >
                      <Download className="w-4 h-4" />
                      Télécharger
                    </button>
                    <button
                      className="h-10 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium flex items-center justify-center transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare(doc.id)}
                      className="h-10 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium flex items-center justify-center transition-all"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-6"
        >
          <p className="text-sm text-blue-800">
            <span className="font-semibold">ℹ️ Note :</span> Vos documents sont 
            disponibles pendant 90 jours. Pensez à les télécharger et les sauvegarder.
          </p>
        </motion.div>
      </div>

      {/* Footer Button */}
      <div className="p-6 border-t bg-white">
        <Button
          onClick={() => onNavigate('home')}
          className="w-full h-14 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-xl font-semibold"
        >
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}
