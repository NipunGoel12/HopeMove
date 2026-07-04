import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';

const initialSignup = {
  full_name: '',
  age: '',
  gender: '',
  phone_number: '',
  email: '',
  address: '',
  paralysis_type: '',
  affected_side: '',
  diagnosis_date: '',
  emergency_contact_name: '',
  emergency_contact_number: '',
  password: '',
  confirm_password: '',
};

const initialLogin = {
  email: '',
  password: '',
};

function getErrorMessage(err) {
  const detail = err?.response?.data?.detail;
  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg || item).join(', ');
  }
  if (typeof detail === 'string') {
    return detail;
  }
  return 'Something went wrong. Please try again.';
}

export default function Auth() {
  const { isAuthenticated, login, register } = useAuth();
  const navigate = useNavigate();
  const [signupData, setSignupData] = useState(initialSignup);
  const [loginData, setLoginData] = useState(initialLogin);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const validateSignup = () => {
    const nextErrors = {};

    if (!signupData.full_name.trim()) nextErrors.full_name = 'Full name is required';
    if (!signupData.age || Number(signupData.age) < 1) nextErrors.age = 'Valid age is required';
    if (!signupData.gender) nextErrors.gender = 'Gender is required';
    if (!signupData.phone_number.trim()) nextErrors.phone_number = 'Phone number is required';
    if (!signupData.email.trim()) nextErrors.email = 'Email is required';
    if (!signupData.address.trim()) nextErrors.address = 'Address is required';
    if (!signupData.paralysis_type.trim()) nextErrors.paralysis_type = 'Paralysis type is required';
    if (!signupData.affected_side) nextErrors.affected_side = 'Affected side is required';
    if (!signupData.diagnosis_date) nextErrors.diagnosis_date = 'Diagnosis date is required';
    if (!signupData.emergency_contact_name.trim()) {
      nextErrors.emergency_contact_name = 'Emergency contact name is required';
    }
    if (!signupData.emergency_contact_number.trim()) {
      nextErrors.emergency_contact_number = 'Emergency contact number is required';
    }
    if (!signupData.password || signupData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters';
    }
    if (signupData.password !== signupData.confirm_password) {
      nextErrors.confirm_password = 'Passwords do not match';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateLogin = () => {
    const nextErrors = {};
    if (!loginData.email.trim()) nextErrors.email = 'Email is required';
    if (!loginData.password) nextErrors.password = 'Password is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateSignup()) return;

    setLoading(true);
    try {
      await register({
        ...signupData,
        age: Number(signupData.age),
      });
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateLogin()) return;

    setLoading(true);
    try {
      await login(loginData.email, loginData.password);
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const updateSignup = (field, value) => {
    setSignupData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const FieldError = ({ name }) =>
    errors[name] ? <p className="mt-1 text-xs text-red-600">{errors[name]}</p> : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Card className="shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Welcome to HopeMove</CardTitle>
          <CardDescription className="text-base">
            Sign in or create an account to begin your recovery journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitError && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {submitError}
            </div>
          )}

          <Tabs defaultValue="login">
            <TabsList>
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Signup</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    value={loginData.email}
                    onChange={(e) => {
                      setLoginData((prev) => ({ ...prev, email: e.target.value }));
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                  />
                  <FieldError name="email" />
                </div>
                <div>
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    value={loginData.password}
                    onChange={(e) => {
                      setLoginData((prev) => ({ ...prev, password: e.target.value }));
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Enter your password"
                  />
                  <FieldError name="password" />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Login'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input
                    id="full_name"
                    value={signupData.full_name}
                    onChange={(e) => updateSignup('full_name', e.target.value)}
                  />
                  <FieldError name="full_name" />
                </div>

                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    min="1"
                    max="120"
                    value={signupData.age}
                    onChange={(e) => updateSignup('age', e.target.value)}
                  />
                  <FieldError name="age" />
                </div>

                <div>
                  <Label>Gender</Label>
                  <Select value={signupData.gender} onValueChange={(v) => updateSignup('gender', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                      <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldError name="gender" />
                </div>

                <div>
                  <Label htmlFor="phone_number">Phone Number</Label>
                  <Input
                    id="phone_number"
                    value={signupData.phone_number}
                    onChange={(e) => updateSignup('phone_number', e.target.value)}
                  />
                  <FieldError name="phone_number" />
                </div>

                <div>
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    value={signupData.email}
                    onChange={(e) => updateSignup('email', e.target.value)}
                  />
                  <FieldError name="email" />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={signupData.address}
                    onChange={(e) => updateSignup('address', e.target.value)}
                  />
                  <FieldError name="address" />
                </div>

                <div>
                  <Label htmlFor="paralysis_type">Paralysis Type</Label>
                  <Input
                    id="paralysis_type"
                    value={signupData.paralysis_type}
                    onChange={(e) => updateSignup('paralysis_type', e.target.value)}
                    placeholder="e.g. Hemiplegia"
                  />
                  <FieldError name="paralysis_type" />
                </div>

                <div>
                  <Label>Affected Side</Label>
                  <Select
                    value={signupData.affected_side}
                    onValueChange={(v) => updateSignup('affected_side', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select side" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Left">Left</SelectItem>
                      <SelectItem value="Right">Right</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldError name="affected_side" />
                </div>

                <div>
                  <Label htmlFor="diagnosis_date">Diagnosis Date</Label>
                  <Input
                    id="diagnosis_date"
                    type="date"
                    value={signupData.diagnosis_date}
                    onChange={(e) => updateSignup('diagnosis_date', e.target.value)}
                  />
                  <FieldError name="diagnosis_date" />
                </div>

                <div>
                  <Label htmlFor="emergency_contact_name">Emergency Contact Name</Label>
                  <Input
                    id="emergency_contact_name"
                    value={signupData.emergency_contact_name}
                    onChange={(e) => updateSignup('emergency_contact_name', e.target.value)}
                  />
                  <FieldError name="emergency_contact_name" />
                </div>

                <div className="sm:col-span-2">
                  <Label htmlFor="emergency_contact_number">Emergency Contact Number</Label>
                  <Input
                    id="emergency_contact_number"
                    value={signupData.emergency_contact_number}
                    onChange={(e) => updateSignup('emergency_contact_number', e.target.value)}
                  />
                  <FieldError name="emergency_contact_number" />
                </div>

                <div>
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    value={signupData.password}
                    onChange={(e) => updateSignup('password', e.target.value)}
                  />
                  <FieldError name="password" />
                </div>

                <div>
                  <Label htmlFor="confirm_password">Confirm Password</Label>
                  <Input
                    id="confirm_password"
                    type="password"
                    value={signupData.confirm_password}
                    onChange={(e) => updateSignup('confirm_password', e.target.value)}
                  />
                  <FieldError name="confirm_password" />
                </div>

                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Creating account...' : 'Create Account'}
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-sm text-text-secondary">
            <Link to="/" className="font-medium text-primary hover:underline">
              Back to Home
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
