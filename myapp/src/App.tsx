import { useState, useEffect } from 'react';
import { RegistrationPage } from './components/RegistrationPage';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { ProfilePage } from './components/ProfilePage';
import { RewardsPage } from './components/RewardsPage';
import { BinMapPage } from './components/BinMapPage';

export type User = {
  id: string;
  name: string;
  email: string;
  points: number;
  transactions: Transaction[];
};

export type Transaction = {
  id: string;
  date: string;
  binId: string;
  wasteType: string;
  weight: number;
  pointsEarned: number;
};

export type Coupon = {
  id: string;
  store: string;
  value: number;
  pointsCost: number;
  logo: string;
  description: string;
};

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'home' | 'profile' | 'rewards' | 'map'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentPage('home');
    }
  }, []);

  const handleRegister = (name: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find((u: any) => u.email === email)) {
      alert('User already exists with this email');
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      points: 0,
      transactions: []
    };

    users.push({ ...newUser, password });
    localStorage.setItem('users', JSON.stringify(users));
    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setCurrentPage('home');
  };

  const handleLogin = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      setCurrentPage('home');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const addTransaction = (transaction: Transaction) => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      points: currentUser.points + transaction.pointsEarned,
      transactions: [transaction, ...currentUser.transactions]
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update in users list
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...updatedUser, password: users[userIndex].password };
      localStorage.setItem('users', JSON.stringify(users));
    }
  };

  const redeemCoupon = (coupon: Coupon) => {
    if (!currentUser || currentUser.points < coupon.pointsCost) {
      alert('Insufficient points');
      return;
    }

    const updatedUser = {
      ...currentUser,
      points: currentUser.points - coupon.pointsCost
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update in users list
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...updatedUser, password: users[userIndex].password };
      localStorage.setItem('users', JSON.stringify(users));
    }

    alert(`Successfully redeemed ${coupon.store} coupon!`);
  };

  if (currentPage === 'register') {
    return (
      <RegistrationPage
        onRegister={handleRegister}
        onSwitchToLogin={() => setCurrentPage('login')}
      />
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentPage('register')}
      />
    );
  }

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'home' && (
        <HomePage
          user={currentUser}
          onNavigate={setCurrentPage}
          onAddTransaction={addTransaction}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          user={currentUser}
          onNavigate={setCurrentPage}
        />
      )}
      {currentPage === 'rewards' && (
        <RewardsPage
          user={currentUser}
          onNavigate={setCurrentPage}
          onRedeemCoupon={redeemCoupon}
        />
      )}
      {currentPage === 'map' && (
        <BinMapPage
          onNavigate={setCurrentPage}
        />
      )}
    </div>
  );
}

export default App;
