import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { User, ArrowRight, Mail, Lock, Eye, EyeOff, Check, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'customer' | 'admin'>('customer');

  useEffect(() => {
    if (location.state && typeof location.state === 'object' && 'isRegistering' in location.state) {
      setIsRegistering(!!location.state.isRegistering);
    }
  }, [location.state]);

  // Password Validation Logic
  const requirements = [
    { regex: /.{8,}/, text: "Mínimo 8 caracteres" },
    { regex: /[0-9]/, text: "Al menos un número" },
    { regex: /[^A-Za-z0-9]/, text: "Al menos un carácter especial" },
  ];

  const getStrength = (pass: string) => {
    let score = 0;
    requirements.forEach(req => {
      if (req.regex.test(pass)) score++;
    });
    return score;
  };

  const strengthScore = getStrength(password);
  const isPasswordValid = strengthScore === requirements.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // If registering, validate password strength
    if (isRegistering && !isPasswordValid) return;

    // In a real app, registration would send data to backend
    login(role, name);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-slate-50 py-10">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 sm:p-10 animate-fade-in transition-all duration-500">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 mb-4">
            <User className="h-6 w-6 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">
            {isRegistering ? 'Crear Cuenta' : 'Bienvenido'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isRegistering 
              ? 'Regístrate para gestionar tus citas fácilmente' 
              : 'Ingresa tus credenciales para continuar'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Nombre de Usuario</label>
            <div className="relative group">
              <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                placeholder="Ej. Ana García"
                required
              />
            </div>
          </div>

          {/* Email Field - Only for Registration */}
          {isRegistering && (
            <div className="animate-fade-in">
              <label className="block text-sm font-medium text-slate-700 mb-2">Correo Electrónico</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                  placeholder="ana@ejemplo.com"
                  required={isRegistering}
                />
              </div>
            </div>
          )}

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Contraseña</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-1"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            
            {/* Password Strength Meter (Registration Only) */}
            {isRegistering && (
              <div className="mt-3 animate-fade-in p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex gap-1 mb-2 h-1.5">
                  {[1, 2, 3].map((level) => (
                    <div 
                      key={level} 
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        strengthScore >= level 
                          ? (strengthScore === 1 ? 'bg-red-500' : strengthScore === 2 ? 'bg-yellow-500' : 'bg-green-500')
                          : 'bg-slate-200'
                      }`} 
                    />
                  ))}
                </div>
                <div className="space-y-1">
                  {requirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      {req.regex.test(password) ? (
                        <Check className="h-3 w-3 text-green-500" />
                      ) : (
                        <X className="h-3 w-3 text-slate-300" />
                      )}
                      <span className={req.regex.test(password) ? 'text-slate-700 font-medium' : 'text-slate-400'}>
                        {req.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Role Selector (Hidden in Reg mode for simplicity, defaults to Customer) */}
          {!isRegistering && (
            <div className="p-1 bg-slate-100 rounded-xl flex">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  role === 'customer' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Cliente
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  role === 'admin' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Admin
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={isRegistering && !isPasswordValid}
            className={`w-full py-3.5 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2 group ${
              isRegistering && !isPasswordValid
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-500/30'
            }`}
          >
            {isRegistering ? 'Registrarse' : 'Entrar'} <ArrowRight className={`w-4 h-4 ${(!isRegistering || isPasswordValid) ? 'group-hover:translate-x-1' : ''} transition-transform`} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setPassword(''); // Clear password when switching modes
            }}
            className="text-sm text-indigo-600 font-medium hover:text-indigo-800 hover:underline transition-all"
          >
            {isRegistering 
              ? '¿Ya tienes cuenta? Inicia Sesión aquí' 
              : '¿No tienes cuenta? Regístrate aquí'}
          </button>
          
          {!isRegistering && (
            <p className="text-xs text-slate-400 mt-4">
              Entorno de demostración.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;