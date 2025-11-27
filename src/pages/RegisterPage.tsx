import { motion } from 'motion/react';
import { Mail, Lock, User, Phone, AlertCircle } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner@2.0.3';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const { register, error } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
      setLocalError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setLocalError('Please enter a valid email');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    if (!agreedToTerms) {
      setLocalError('Please agree to the Terms & Conditions');
      return;
    }

    setIsLoading(true);

    const success = await register(name, email, phone, password);

    setIsLoading(false);

    if (success) {
      toast.success('Account created successfully!');
      // Redirect to dashboard
      window.location.hash = '#/dashboard';
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setIsSocialLoading(provider);
    setLocalError(null);

    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock social login - in production, this would integrate with OAuth
    const mockSocialUser = {
      name: provider === 'google' ? 'Google User' : 'Facebook User',
      email: `user@${provider}.com`,
      phone: '+964 770 123 4567',
      provider: provider,
    };

    // Simulate successful registration
    const success = await register(mockSocialUser.name, mockSocialUser.email, mockSocialUser.phone, 'social-login-token');

    setIsSocialLoading(null);

    if (success) {
      toast.success(`Successfully signed up with ${provider === 'google' ? 'Google' : 'Facebook'}!`);
      window.location.hash = '#/dashboard';
    } else {
      toast.error(`Failed to sign up with ${provider === 'google' ? 'Google' : 'Facebook'}`);
    }
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 md:p-12 angel-card-shadow"
      >
        <div className="mb-8">
          <h1 className="mb-2 bg-gradient-to-r from-[#D4AF37] to-[#F4D03F] bg-clip-text text-transparent">
            Angel
          </h1>
          <h3 className="mb-2">Create Account</h3>
          <p className="text-gray-600">Join the Angel family today</p>
        </div>

        {/* Error Message */}
        {displayError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{displayError}</p>
          </motion.div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div>
            <label className="block text-sm mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Mohammed Ahmed"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none transition-colors bg-white"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none transition-colors bg-white"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                placeholder="+964 770 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none transition-colors bg-white"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none transition-colors bg-white"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-2">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-[#D4AF37] focus:outline-none transition-colors bg-white"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 mt-1 accent-[#D4AF37]"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              disabled={isLoading}
            />
            <span className="text-sm text-gray-700">
              I agree to the{' '}
              <a href="#/terms" className="text-[#D4AF37] hover:underline">
                Terms & Conditions
              </a>{' '}
              and{' '}
              <a href="#/privacy" className="text-[#D4AF37] hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 angel-gold-gradient text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="my-8 flex items-center gap-4">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-sm text-gray-500">Or register with</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {/* Google Signup */}
          <motion.button
            type="button"
            onClick={() => handleSocialLogin('google')}
            disabled={isSocialLoading !== null}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative py-4 px-4 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 bg-white disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
            {isSocialLoading === 'google' && (
              <motion.div
                className="absolute inset-0 bg-[#D4AF37]/10"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
            )}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>
              {isSocialLoading === 'google' ? 'Connecting...' : 'Google'}
            </span>
          </motion.button>

          {/* Facebook Signup */}
          <motion.button
            type="button"
            onClick={() => handleSocialLogin('facebook')}
            disabled={isSocialLoading !== null}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative py-4 px-4 border-2 border-gray-300 rounded-xl hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 bg-white disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
            {isSocialLoading === 'facebook' && (
              <motion.div
                className="absolute inset-0 bg-[#D4AF37]/10"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              />
            )}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>
              {isSocialLoading === 'facebook' ? 'Connecting...' : 'Facebook'}
            </span>
          </motion.button>
        </div>

        {/* Login Link */}
        <p className="text-center text-gray-600">
          Already have an account?{' '}
          <a href="#/login" className="text-[#D4AF37] hover:underline">
            Sign In
          </a>
        </p>
      </motion.div>
    </div>
  );
}