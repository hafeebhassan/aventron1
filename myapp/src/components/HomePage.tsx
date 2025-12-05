import { useState } from 'react';
import { QrCode, Award, User, Map, LogOut, Sparkles } from 'lucide-react';
import { QRScanner } from './QRScanner';
import type { User as UserType, Transaction } from '../App';

type Props = {
  user: UserType;
  onNavigate: (page: 'home' | 'profile' | 'rewards' | 'map') => void;
  onAddTransaction: (transaction: Transaction) => void;
  onLogout: () => void;
};

export function HomePage({ user, onNavigate, onAddTransaction, onLogout }: Props) {
  const [showScanner, setShowScanner] = useState(false);

  const handleScanSuccess = (binId: string, wasteTypes: string[]) => {
    setShowScanner(false);
    
    // Simulate bin weighing process for each waste type
    setTimeout(() => {
      let totalPoints = 0;
      const details: string[] = [];

      // Create a transaction for each waste type
      wasteTypes.forEach((wasteType) => {
        const weight = parseFloat((Math.random() * 5 + 0.5).toFixed(2)); // 0.5 to 5.5 kg
        const pointsEarned = Math.round(weight * 10);
        totalPoints += pointsEarned;

        const transaction: Transaction = {
          id: `${Date.now()}-${wasteType}`,
          date: new Date().toISOString(),
          binId,
          wasteType,
          weight,
          pointsEarned
        };

        onAddTransaction(transaction);
        details.push(`${wasteType}: ${weight} kg (+${pointsEarned} points)`);
      });

      // Show success message with all details
      alert(
        `Waste Disposed Successfully!\n\n${details.join('\n')}\n\nTotal Points Earned: +${totalPoints}`
      );
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Recycle className="size-6" />
              </div>
              <div>
                <h1>SmartBin</h1>
                <p className="text-green-100 text-sm">Welcome, {user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
            >
              <LogOut className="size-5" />
            </button>
          </div>

          {/* Points Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">Your Points</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl">{user.points}</span>
                  <span className="text-green-100">points</span>
                </div>
              </div>
              <div className="bg-yellow-400 p-3 rounded-full">
                <Award className="size-8 text-yellow-900" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* QR Scanner Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-2 rounded-lg">
              <QrCode className="size-6 text-green-600" />
            </div>
            <div>
              <h2>Dispose Waste</h2>
              <p className="text-gray-600 text-sm">Scan QR code on SmartBin to dispose waste</p>
            </div>
          </div>

          {!showScanner ? (
            <button
              onClick={() => setShowScanner(true)}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center gap-2"
            >
              <QrCode className="size-5" />
              Scan QR Code
            </button>
          ) : (
            <QRScanner onScanSuccess={handleScanSuccess} onClose={() => setShowScanner(false)} />
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => onNavigate('profile')}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition-shadow"
          >
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <User className="size-6 text-blue-600" />
            </div>
            <p className="text-gray-800 text-sm text-center">Profile</p>
          </button>

          <button
            onClick={() => onNavigate('rewards')}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition-shadow"
          >
            <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Sparkles className="size-6 text-yellow-600" />
            </div>
            <p className="text-gray-800 text-sm text-center">Rewards</p>
          </button>

          <button
            onClick={() => onNavigate('map')}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition-shadow"
          >
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Map className="size-6 text-purple-600" />
            </div>
            <p className="text-gray-800 text-sm text-center">Bin Map</p>
          </button>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="mb-4">Recent Activity</h2>
          {user.transactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No transactions yet</p>
              <p className="text-sm">Start by scanning a QR code to dispose waste</p>
            </div>
          ) : (
            <div className="space-y-3">
              {user.transactions.slice(0, 5).map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Recycle className="size-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-800">{transaction.wasteType}</p>
                      <p className="text-gray-500 text-sm">
                        {transaction.weight} kg • {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-green-600">
                    +{transaction.pointsEarned}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Recycle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  );
}