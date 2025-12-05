import { ArrowLeft, MapPin, Navigation, Battery, Trash2 } from 'lucide-react';

type Props = {
  onNavigate: (page: 'home' | 'profile' | 'rewards' | 'map') => void;
};

type SmartBin = {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  distance: string;
  capacity: number;
  status: 'online' | 'offline' | 'full';
};

const smartBins: SmartBin[] = [
  {
    id: 'BIN-001',
    name: 'Central Park SmartBin',
    location: 'Central Park, Main Entrance',
    latitude: 40.7829,
    longitude: -73.9654,
    distance: '0.3 km',
    capacity: 75,
    status: 'online'
  },
  {
    id: 'BIN-002',
    name: 'City Mall SmartBin',
    location: 'City Mall, Food Court',
    latitude: 40.7580,
    longitude: -73.9855,
    distance: '0.8 km',
    capacity: 45,
    status: 'online'
  },
  {
    id: 'BIN-003',
    name: 'Library SmartBin',
    location: 'Public Library, East Wing',
    latitude: 40.7532,
    longitude: -73.9822,
    distance: '1.2 km',
    capacity: 90,
    status: 'full'
  },
  {
    id: 'BIN-004',
    name: 'Train Station SmartBin',
    location: 'Main Train Station, Platform 2',
    latitude: 40.7506,
    longitude: -73.9935,
    distance: '1.5 km',
    capacity: 60,
    status: 'online'
  },
  {
    id: 'BIN-005',
    name: 'Beach Promenade SmartBin',
    location: 'Beach Promenade, North Section',
    latitude: 40.7690,
    longitude: -73.9652,
    distance: '2.1 km',
    capacity: 30,
    status: 'offline'
  }
];

export function BinMapPage({ onNavigate }: Props) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'offline':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'full':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCapacityColor = (capacity: number) => {
    if (capacity >= 70) return 'bg-green-500';
    if (capacity >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6"
          >
            <ArrowLeft className="size-5" />
            Back to Home
          </button>

          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-full">
              <MapPin className="size-6" />
            </div>
            <div>
              <h1 className="mb-1">SmartBin Locator</h1>
              <p className="text-purple-100">Find nearest SmartBins in your area</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Map Placeholder */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="h-80 bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 relative">
            {/* Mock Map */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="size-16 text-purple-600 mx-auto mb-3" />
                <p className="text-gray-700">Interactive Map View</p>
                <p className="text-gray-500 text-sm">Shows all SmartBins in your vicinity</p>
              </div>
            </div>

            {/* Map Pins (Mock) */}
            <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-green-500 w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <Trash2 className="size-4 text-white" />
              </div>
            </div>
            <div className="absolute top-2/3 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-green-500 w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>
                <Trash2 className="size-4 text-white" />
              </div>
            </div>

            {/* Current Location Indicator */}
            <div className="absolute bottom-8 left-8 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <Navigation className="size-4 text-blue-600" />
              <span className="text-sm">Your Location</span>
            </div>
          </div>
        </div>

        {/* Bins List */}
        <div className="space-y-4">
          <h2 className="mb-4">Nearby SmartBins ({smartBins.length})</h2>
          
          {smartBins.map((bin) => (
            <div
              key={bin.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Trash2 className="size-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 mb-1">{bin.name}</h3>
                    <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                      <MapPin className="size-4" />
                      <span>{bin.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Navigation className="size-4" />
                      <span>{bin.distance} away</span>
                    </div>
                  </div>
                </div>

                <div className={`px-3 py-1 rounded-full border text-sm capitalize ${getStatusColor(bin.status)}`}>
                  {bin.status}
                </div>
              </div>

              {/* Capacity Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Battery className="size-4 text-gray-500" />
                    <span className="text-gray-700 text-sm">Capacity</span>
                  </div>
                  <span className="text-gray-700 text-sm">{bin.capacity}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getCapacityColor(bin.capacity)}`}
                    style={{ width: `${bin.capacity}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all text-sm">
                  Get Directions
                </button>
                <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm">
                  View QR
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-6 bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-800 mb-3">Status Legend</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-700 text-sm">Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-700 text-sm">Full</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-700 text-sm">Offline</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
