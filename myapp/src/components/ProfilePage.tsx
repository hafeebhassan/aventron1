import { ArrowLeft, Award, TrendingUp, Calendar, Package } from 'lucide-react';
import type { User } from '../App';

type Props = {
  user: User;
  onNavigate: (page: 'home' | 'profile' | 'rewards' | 'map') => void;
};

export function ProfilePage({ user, onNavigate }: Props) {
  const totalWaste = user.transactions.reduce((sum, t) => sum + t.weight, 0);
  const wasteByType = user.transactions.reduce((acc, t) => {
    acc[t.wasteType] = (acc[t.wasteType] || 0) + t.weight;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6"
          >
            <ArrowLeft className="size-5" />
            Back to Home
          </button>

          <div className="text-center">
            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <h1 className="mb-1">{user.name}</h1>
            <p className="text-green-100">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Award className="size-5 text-yellow-600" />
              </div>
              <p className="text-gray-600">Total Points</p>
            </div>
            <p className="text-3xl text-gray-800">{user.points}</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <Package className="size-5 text-green-600" />
              </div>
              <p className="text-gray-600">Total Waste</p>
            </div>
            <p className="text-3xl text-gray-800">{totalWaste.toFixed(1)} kg</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <TrendingUp className="size-5 text-blue-600" />
              </div>
              <p className="text-gray-600">Transactions</p>
            </div>
            <p className="text-3xl text-gray-800">{user.transactions.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Calendar className="size-5 text-purple-600" />
              </div>
              <p className="text-gray-600">Member Since</p>
            </div>
            <p className="text-sm text-gray-800">Dec 2025</p>
          </div>
        </div>

        {/* Waste Breakdown */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="mb-4">Waste Breakdown</h2>
          {Object.keys(wasteByType).length === 0 ? (
            <p className="text-gray-500 text-center py-4">No waste disposed yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(wasteByType).map(([type, weight]) => {
                const percentage = (weight / totalWaste) * 100;
                return (
                  <div key={type}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700">{type}</span>
                      <span className="text-gray-600">{weight.toFixed(2)} kg</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="mb-4">Transaction History</h2>
          {user.transactions.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No transactions yet</p>
          ) : (
            <div className="space-y-2">
              {user.transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Package className="size-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-800">{transaction.wasteType}</p>
                      <p className="text-gray-500 text-sm">
                        Bin: {transaction.binId} • {transaction.weight} kg
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600">+{transaction.pointsEarned}</p>
                    <p className="text-gray-500 text-xs">
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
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
