import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, LogIn, ShieldCheck, User } from 'lucide-react';

export const ADMIN_PW_KEY = 'alfamek_admin_pw';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ user, password }),
      });
      if (!res.ok) {
        setError('Identifiants incorrects.');
        return;
      }
      try {
        sessionStorage.setItem(ADMIN_PW_KEY, password);
      } catch {
        // ignore
      }
      navigate('/admin');
    } catch {
      setError('Problème de connexion. Réessayez.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f9f9fb] py-16 min-h-screen">
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#fff2ef] text-[#fe3106] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#141617]">Connexion admin</h1>
            <p className="text-sm text-gray-600">Espace réservé à la gestion des commandes.</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Utilisateur</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:opacity-60 text-white font-extrabold text-sm cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="text-center text-xs text-gray-500">
            <Link to="/" className="hover:text-[#fe3106]">
              Retour à la boutique
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
