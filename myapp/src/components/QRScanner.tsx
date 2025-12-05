import { useState, useEffect } from 'react';
import { QrCode, X, CheckCircle, Loader, Check } from 'lucide-react';

type Props = {
  onScanSuccess: (binId: string, wasteTypes: string[]) => void;
  onClose: () => void;
};

export function QRScanner({ onScanSuccess, onClose }: Props) {
  const [scanning, setScanning] = useState(true);
  const [scannedBinId, setScannedBinId] = useState<string | null>(null);
  const [selectedWasteTypes, setSelectedWasteTypes] = useState<string[]>([]);
  const [openingLids, setOpeningLids] = useState(false);

  const wasteTypes = [
    { id: 'plastic', name: 'Plastic', color: 'bg-blue-500', icon: '♻️' },
    { id: 'paper', name: 'Paper', color: 'bg-green-500', icon: '📄' },
    { id: 'metal', name: 'Metal', color: 'bg-gray-500', icon: '🔩' },
    { id: 'glass', name: 'Glass', color: 'bg-purple-500', icon: '🍾' },
    { id: 'organic', name: 'Organic', color: 'bg-amber-600', icon: '🍃' }
  ];

  // Simulate QR code scanning
  useEffect(() => {
    if (scanning) {
      const timer = setTimeout(() => {
        const binId = `BIN-${Math.floor(Math.random() * 1000)}`;
        setScannedBinId(binId);
        setScanning(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [scanning]);

  const toggleWasteType = (wasteType: string) => {
    setSelectedWasteTypes(prev => {
      if (prev.includes(wasteType)) {
        return prev.filter(t => t !== wasteType);
      } else {
        return [...prev, wasteType];
      }
    });
  };

  const handleConfirmSelection = () => {
    if (selectedWasteTypes.length === 0) {
      alert('Please select at least one waste type');
      return;
    }

    setOpeningLids(true);

    // Simulate lids opening and disposal process
    setTimeout(() => {
      if (scannedBinId) {
        onScanSuccess(scannedBinId, selectedWasteTypes);
      }
    }, 2500);
  };

  return (
    <div className="relative bg-gray-900 rounded-xl overflow-hidden">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
      >
        <X className="size-5 text-white" />
      </button>

      {/* Scanner Area */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-8">
        {scanning && (
          <div className="relative py-12">
            <div className="w-48 h-48 border-4 border-green-500 rounded-xl relative animate-pulse">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white -translate-x-1 -translate-y-1 rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white translate-x-1 -translate-y-1 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white -translate-x-1 translate-y-1 rounded-bl-lg"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white translate-x-1 translate-y-1 rounded-br-lg"></div>
              
              {/* QR Code Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <QrCode className="size-20 text-green-400" />
              </div>
            </div>
            
            {/* Scanning Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-scan"></div>
          </div>
        )}

        {scannedBinId && !openingLids && (
          <div className="text-center text-white w-full max-w-md">
            <div className="mb-6 flex justify-center">
              <div className="bg-green-500 p-4 rounded-full">
                <CheckCircle className="size-12" />
              </div>
            </div>
            <h3 className="mb-2">QR Code Scanned!</h3>
            <p className="text-gray-300 mb-6">Bin ID: {scannedBinId}</p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <p className="text-white mb-2">Select Waste Types</p>
              <p className="text-gray-400 text-sm mb-4">You can select multiple types</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {wasteTypes.map((type) => {
                  const isSelected = selectedWasteTypes.includes(type.name);
                  return (
                    <button
                      key={type.id}
                      onClick={() => toggleWasteType(type.name)}
                      className={`${type.color} ${isSelected ? 'ring-4 ring-white' : 'opacity-70'} hover:opacity-100 text-white p-4 rounded-lg transition-all transform hover:scale-105 flex flex-col items-center gap-2 relative`}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                          <Check className="size-4 text-green-600" />
                        </div>
                      )}
                      <span className="text-2xl">{type.icon}</span>
                      <span className="text-sm">{type.name}</span>
                    </button>
                  );
                })}
              </div>
              
              {selectedWasteTypes.length > 0 && (
                <div className="mb-4 p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                  <p className="text-green-300 text-sm">
                    {selectedWasteTypes.length} compartment{selectedWasteTypes.length > 1 ? 's' : ''} selected
                  </p>
                </div>
              )}

              <button
                onClick={handleConfirmSelection}
                disabled={selectedWasteTypes.length === 0}
                className={`w-full py-3 rounded-lg transition-all ${
                  selectedWasteTypes.length > 0
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                Open Selected Compartments
              </button>
            </div>
          </div>
        )}

        {openingLids && (
          <div className="text-center text-white">
            <div className="mb-4 flex justify-center">
              <div className="bg-green-500 p-4 rounded-full">
                <CheckCircle className="size-12" />
              </div>
            </div>
            <h3 className="mb-2">Opening Compartments</h3>
            <div className="flex items-center justify-center gap-2 text-green-400 mb-4">
              <Loader className="size-5 animate-spin" />
              <p>Please wait...</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-sm text-gray-300 mb-3">Opening {selectedWasteTypes.length} compartment{selectedWasteTypes.length > 1 ? 's' : ''}:</p>
              <div className="flex flex-wrap gap-2 justify-center mb-3">
                {selectedWasteTypes.map((type) => (
                  <span key={type} className="bg-green-500 px-3 py-1 rounded-full text-sm">
                    {type}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-300">Please dispose your waste in the respective compartments</p>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-gray-800 p-4 text-center">
        <p className="text-white text-sm">
          {scanning && 'Position the QR code within the frame'}
          {scannedBinId && !openingLids && 'Select one or more waste types to dispose'}
          {openingLids && 'Weighing your waste in each compartment...'}
        </p>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(192px);
          }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}