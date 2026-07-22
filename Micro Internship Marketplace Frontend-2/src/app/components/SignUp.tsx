import { useState } from "react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  GraduationCap,
  User,
  Phone,
  Briefcase,
} from "lucide-react";

export function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userType, setUserType] = useState<"student" | "company">("student");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            MicroIntern
          </Link>
        </div>
      </div>

      {/* Sign Up Form */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
          <p className="text-slate-600">
            Join thousands of students and companies on MicroIntern
          </p>
        </div>

        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">Sign Up</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs
              value={userType}
              onValueChange={(value) =>
                setUserType(value as "student" | "company")
              }
              className="mb-6"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="student" className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Student
                </TabsTrigger>
                <TabsTrigger value="company" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Company
                </TabsTrigger>
              </TabsList>

              {/* Student Sign Up */}
              <TabsContent value="student" className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="student-firstname">First Name</Label>
                    <Input
                      id="student-firstname"
                      type="text"
                      placeholder="John"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="student-lastname">Last Name</Label>
                    <Input
                      id="student-lastname"
                      type="text"
                      placeholder="Doe"
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="student-email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    University Email Address
                  </Label>
                  <Input
                    id="student-email"
                    type="email"
                    placeholder="student@university.edu"
                    className="mt-2"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Use your .edu email for automatic verification
                  </p>
                </div>

                <div>
                  <Label htmlFor="student-phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="student-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="student-university">University/College</Label>
                  <Input
                    id="student-university"
                    type="text"
                    placeholder="e.g., MIT, Stanford"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="student-major">Major/Field of Study</Label>
                  <Input
                    id="student-major"
                    type="text"
                    placeholder="e.g., Computer Science"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="student-password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Password
                  </Label>
                  <div className="relative mt-2">
                    <Input
                      id="student-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="student-confirm-password">
                    Confirm Password
                  </Label>
                  <div className="relative mt-2">
                    <Input
                      id="student-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input type="checkbox" id="student-terms" className="mt-1" />
                  <label htmlFor="student-terms" className="text-sm text-slate-600">
                    I agree to the{" "}
                    <Link to="/terms" className="text-blue-600 hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <Button className="w-full" size="lg" asChild>
                  <Link to="/student">Create Student Account</Link>
                </Button>
              </TabsContent>

              {/* Company Sign Up */}
              <TabsContent value="company" className="space-y-4 mt-6">
                <div>
                  <Label htmlFor="company-name" className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Company Name
                  </Label>
                  <Input
                    id="company-name"
                    type="text"
                    placeholder="Your Company Inc."
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company-industry" className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Industry
                  </Label>
                  <Input
                    id="company-industry"
                    type="text"
                    placeholder="e.g., Technology, Marketing"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company-size">Company Size</Label>
                  <select
                    id="company-size"
                    className="w-full mt-2 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select company size</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-500">201-500 employees</option>
                    <option value="500+">500+ employees</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contact-firstname" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Contact First Name
                    </Label>
                    <Input
                      id="contact-firstname"
                      type="text"
                      placeholder="Jane"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-lastname">Contact Last Name</Label>
                    <Input
                      id="contact-lastname"
                      type="text"
                      placeholder="Smith"
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="company-email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Company Email Address
                  </Label>
                  <Input
                    id="company-email"
                    type="email"
                    placeholder="you@company.com"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company-phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="company-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company-website">Company Website (Optional)</Label>
                  <Input
                    id="company-website"
                    type="url"
                    placeholder="https://www.yourcompany.com"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="company-password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Password
                  </Label>
                  <div className="relative mt-2">
                    <Input
                      id="company-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="company-confirm-password">
                    Confirm Password
                  </Label>
                  <div className="relative mt-2">
                    <Input
                      id="company-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input type="checkbox" id="company-terms" className="mt-1" />
                  <label htmlFor="company-terms" className="text-sm text-slate-600">
                    I agree to the{" "}
                    <Link to="/terms" className="text-blue-600 hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </Link>
                    , and confirm that my company information is accurate.
                  </label>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> All companies undergo a verification
                    process before being able to post tasks. You'll receive an email
                    within 24-48 hours regarding your verification status.
                  </p>
                </div>

                <Button className="w-full" size="lg" asChild>
                  <Link to="/company">Create Company Account</Link>
                </Button>
              </TabsContent>
            </Tabs>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-slate-500">
                  Already have an account?
                </span>
              </div>
            </div>

            <Button variant="outline" className="w-full" asChild>
              <Link to="/signin">Sign In</Link>
            </Button>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-500 mt-6">
          By creating an account, you acknowledge that MicroIntern is a marketplace
          platform and agree to our 5% commission model on all transactions.
        </p>
      </div>
    </div>
  );
}
