import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import {
  Briefcase,
  DollarSign,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Target,
  Zap,
  Star
} from "lucide-react";
import { mockApplications, mockPayments, mockTasks } from "../data/mockData";
import { PortfolioUpload } from "./PortfolioUpload";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const skillProgressionData = [
  { name: "Week 1", React: 20, Python: 10, Design: 30 },
  { name: "Week 2", React: 35, Python: 15, Design: 35 },
  { name: "Week 3", React: 50, Python: 25, Design: 40 },
  { name: "Week 4", React: 65, Python: 45, Design: 50 },
  { name: "Week 5", React: 85, Python: 60, Design: 65 },
];

export function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [studentSkills, setStudentSkills] = useState<string[]>([]);
  const [hasPortfolio, setHasPortfolio] = useState(false);
  const [showPortfolioSetup, setShowPortfolioSetup] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<"Easy" | "Medium" | "Hard" | null>(null);

  // Calculate stats
  const totalEarnings = mockPayments.reduce((sum, p) => sum + p.netAmount, 0);
  const completedTasks = mockApplications.filter(
    (a) => a.status === "completed"
  ).length;
  const pendingApplications = mockApplications.filter(
    (a) => a.status === "pending"
  ).length;
  const acceptedApplications = mockApplications.filter(
    (a) => a.status === "accepted"
  ).length;

  // Get recommended tasks based on skills
  const recommendedTasks = mockTasks.filter((task) =>
    task.skills.some((skill) => studentSkills.includes(skill))
  );

  const handlePortfolioComplete = (skills: string[]) => {
    setStudentSkills(skills);
    setHasPortfolio(true);
    setShowPortfolioSetup(false);
    setActiveTab("overview");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "accepted":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const getCompletedTasksByDifficulty = (diff: "Easy" | "Medium" | "Hard") => {
    return mockApplications.filter(
      (app) => app.status === "completed" && mockTasks.find((t) => t.id === app.taskId)?.difficulty === diff
    );
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Student Dashboard</h1>
              <p className="text-blue-100">
                Welcome back! Track your applications and earnings
              </p>
            </div>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link to="/marketplace">Browse Tasks</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{totalEarnings.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Completed Tasks</p>
                  <p className="text-2xl font-bold">{completedTasks}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Active Tasks</p>
                  <p className="text-2xl font-bold">{acceptedApplications}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Briefcase className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold">{pendingApplications}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics & Progress</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="payments">Payment History</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Portfolio Setup Prompt or Recommended Tasks */}
            {!hasPortfolio && !showPortfolioSetup && (
              <Card className="border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Sparkles className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        Set Up Your Portfolio
                      </h3>
                      <p className="text-slate-600 mb-4">
                        Upload your portfolio and let our AI automatically detect your skills
                        from your bio, projects, and links. We'll match you with the most
                        relevant tasks based on your expertise!
                      </p>
                      <Button
                        onClick={() => setShowPortfolioSetup(true)}
                        className="bg-blue-600"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Set Up Portfolio Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {showPortfolioSetup && (
              <PortfolioUpload onComplete={handlePortfolioComplete} />
            )}

            {hasPortfolio && !showPortfolioSetup && (
              <>
                {/* Recommended Tasks Based on Skills */}
                <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-green-600" />
                        Recommended For You
                      </CardTitle>
                      <Badge className="bg-green-600 text-white">
                        {recommendedTasks.length} matches
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600">
                      Tasks matching your skills: {studentSkills.slice(0, 3).join(", ")}
                      {studentSkills.length > 3 && ` +${studentSkills.length - 3} more`}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendedTasks.slice(0, 3).map((task) => (
                        <div
                          key={task.id}
                          className="p-4 bg-white border rounded-lg hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{task.title}</h4>
                              <p className="text-sm text-slate-600 mb-2">
                                {task.company}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {task.skills
                                  .filter((skill) => studentSkills.includes(skill))
                                  .map((skill) => (
                                    <Badge
                                      key={skill}
                                      className="bg-green-100 text-green-800"
                                    >
                                      {skill}
                                    </Badge>
                                  ))}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold text-green-600">
                                ₹{task.payment}
                              </div>
                              <div className="text-xs text-slate-500">
                                Net: ₹{(task.payment * 0.95).toFixed(0)}
                              </div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" asChild className="w-full mt-2">
                            <Link to={`/task/${task.id}`}>
                              View Details <ExternalLink className="w-3 h-3 ml-2" />
                            </Link>
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4" asChild>
                      <Link to="/marketplace">View All Recommended Tasks</Link>
                    </Button>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recent Applications */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Recent Applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockApplications.slice(0, 3).map((app) => (
                          <div
                            key={app.id}
                            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                          >
                            <div className="flex-1">
                              <p className="font-semibold">{app.taskTitle}</p>
                              <p className="text-sm text-slate-600">{app.company}</p>
                            </div>
                            <Badge className={getStatusColor(app.status)}>
                              {app.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        View All Applications
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Earnings Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Earnings Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm">This Month</span>
                            <span className="font-semibold">₹332.50</span>
                          </div>
                          <Progress value={66} />
                        </div>
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm">Last Month</span>
                            <span className="font-semibold">₹665.00</span>
                          </div>
                          <Progress value={100} />
                        </div>
                        <div className="pt-4 border-t">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600">
                              Total Commission Paid
                            </span>
                            <span className="font-semibold text-slate-900">
                              ₹
                              {mockPayments
                                .reduce((sum, p) => sum + p.commission, 0)
                                .toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}

            {/* Achievements */}
            {hasPortfolio && !showPortfolioSetup && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Achievements & Milestones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg">
                      <div className="text-2xl mb-2">🏆</div>
                      <p className="font-semibold">First Task</p>
                      <p className="text-sm text-slate-600">
                        Completed your first micro-internship
                      </p>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg">
                      <div className="text-2xl mb-2">💰</div>
                      <p className="font-semibold">₹10,000 Earned</p>
                      <p className="text-sm text-slate-600">
                        Reached ₹10,000 in total earnings
                      </p>
                    </div>
                    <div className="p-4 bg-slate-100 rounded-lg opacity-60">
                      <div className="text-2xl mb-2">⭐</div>
                      <p className="font-semibold">5-Star Rating</p>
                      <p className="text-sm text-slate-600">
                        Locked - Earn 10 5-star reviews
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-1 gap-6">

              {/* Task Difficulty Pyramid */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-500" />
                    Task Difficulty Pyramid
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center py-8">
                   <div className="w-full max-w-sm space-y-2 text-center text-white font-semibold">
                      <div 
                        className="w-1/3 mx-auto bg-red-500 py-3 rounded-t-lg shadow-md relative group cursor-pointer hover:bg-red-600"
                        onClick={() => setSelectedDifficulty(selectedDifficulty === "Hard" ? null : "Hard")}
                      >
                        Hard <span className="text-xs bg-white text-red-600 px-2 py-0.5 rounded-full ml-2">1</span>
                        <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-xs rounded shadow-xl z-10 text-white">Click to view completed Hard tasks</div>
                      </div>
                      <div 
                        className="w-2/3 mx-auto bg-blue-500 py-3 shadow-md relative group cursor-pointer hover:bg-blue-600"
                        onClick={() => setSelectedDifficulty(selectedDifficulty === "Medium" ? null : "Medium")}
                      >
                        Medium <span className="text-xs bg-white text-blue-600 px-2 py-0.5 rounded-full ml-2">0</span>
                        <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-xs rounded shadow-xl z-10 text-white">Click to view completed Medium tasks</div>
                      </div>
                      <div 
                        className="w-full mx-auto bg-green-500 py-3 rounded-b-lg shadow-md relative group cursor-pointer hover:bg-green-600"
                        onClick={() => setSelectedDifficulty(selectedDifficulty === "Easy" ? null : "Easy")}
                      >
                        Easy <span className="text-xs bg-white text-green-600 px-2 py-0.5 rounded-full ml-2">0</span>
                        <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-xs rounded shadow-xl z-10 text-white">Click to view completed Easy tasks</div>
                      </div>
                   </div>
                   <p className="text-sm text-slate-500 mt-6 text-center max-w-xs">
                     Master Hard tasks to appear in the top recruiter talent pool! Click on a level to see your tasks.
                   </p>

                   {selectedDifficulty && (
                     <div className="mt-8 w-full max-w-2xl text-left bg-slate-50 border rounded-lg p-4">
                       <h3 className="font-semibold text-lg mb-4 flex items-center justify-between">
                         Completed {selectedDifficulty} Tasks
                         <Badge variant="outline">{getCompletedTasksByDifficulty(selectedDifficulty).length} found</Badge>
                       </h3>
                       {getCompletedTasksByDifficulty(selectedDifficulty).length > 0 ? (
                         <div className="space-y-3">
                           {getCompletedTasksByDifficulty(selectedDifficulty).map(app => (
                             <div key={app.id} className="p-3 bg-white border rounded shadow-sm flex justify-between items-center">
                               <div>
                                 <p className="font-medium text-slate-900">{app.taskTitle}</p>
                                 <p className="text-sm text-slate-500">{app.company}</p>
                               </div>
                               <Badge className="bg-green-100 text-green-800">Completed</Badge>
                             </div>
                           ))}
                         </div>
                       ) : (
                         <p className="text-slate-500 italic text-center py-4">No completed {selectedDifficulty} tasks yet.</p>
                       )}
                     </div>
                   )}
                </CardContent>
              </Card>
            </div>
            
            {/* Badges and Gamification */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Your Badges & Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                   <div className="flex flex-col items-center p-4 bg-amber-50 border border-amber-200 rounded-xl w-32 text-center">
                     <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-2">
                       <Award className="w-6 h-6 text-amber-600" />
                     </div>
                     <span className="font-semibold text-sm text-amber-900">Hireable Talent</span>
                   </div>
                   <div className="flex flex-col items-center p-4 bg-blue-50 border border-blue-200 rounded-xl w-32 text-center">
                     <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                       <Zap className="w-6 h-6 text-blue-600" />
                     </div>
                     <span className="font-semibold text-sm text-blue-900">Top Coder</span>
                   </div>
                   <div className="flex flex-col items-center p-4 bg-green-50 border border-green-200 rounded-xl w-32 text-center">
                     <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                       <TrendingUp className="w-6 h-6 text-green-600" />
                     </div>
                     <span className="font-semibold text-sm text-green-900">Fast Learner</span>
                   </div>
                   <div className="flex flex-col items-center p-4 bg-slate-50 border border-slate-200 rounded-xl w-32 text-center opacity-50 grayscale">
                     <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mb-2">
                       <Star className="w-6 h-6 text-slate-400" />
                     </div>
                     <span className="font-semibold text-sm text-slate-600">Perfect 5-Star</span>
                     <span className="text-[10px] mt-1 text-slate-500">Locked</span>
                   </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>All Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-1 mb-3 sm:mb-0">
                        <h3 className="font-semibold mb-1">{app.taskTitle}</h3>
                        <p className="text-sm text-slate-600 mb-2">
                          {app.company}
                        </p>
                        <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                          <span>Applied: {app.appliedDate}</span>
                          <span>•</span>
                          <span className="text-green-600 font-semibold">
                            ₹{app.payment}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(app.status)}>
                          {app.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-1">
                        Commission Information
                      </p>
                      <p className="text-sm text-blue-800">
                        MicroIntern charges a 5% platform commission on all
                        payments. This helps us maintain a secure, verified
                        marketplace for students and companies.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b">
                      <tr className="text-left">
                        <th className="pb-3 font-semibold">Task</th>
                        <th className="pb-3 font-semibold">Company</th>
                        <th className="pb-3 font-semibold">Date</th>
                        <th className="pb-3 font-semibold text-right">Amount</th>
                        <th className="pb-3 font-semibold text-right">
                          Commission (5%)
                        </th>
                        <th className="pb-3 font-semibold text-right">Net</th>
                        <th className="pb-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {mockPayments.map((payment) => (
                        <tr key={payment.id} className="hover:bg-slate-50">
                          <td className="py-4">{payment.taskTitle}</td>
                          <td className="py-4 text-slate-600">
                            {payment.company}
                          </td>
                          <td className="py-4 text-slate-600">
                            {payment.date}
                          </td>
                          <td className="py-4 text-right font-semibold">
                            ₹{payment.amount}
                          </td>
                          <td className="py-4 text-right text-slate-600">
                            ₹{payment.commission.toFixed(2)}
                          </td>
                          <td className="py-4 text-right font-semibold text-green-600">
                            ₹{payment.netAmount.toFixed(2)}
                          </td>
                          <td className="py-4">
                            <Badge
                              className={getPaymentStatusColor(payment.status)}
                            >
                              {payment.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                      JD
                    </div>
                    <h2 className="text-xl font-semibold mb-1">John Doe</h2>
                    <p className="text-slate-600 mb-4">Computer Science, MIT</p>
                    <Badge className="bg-green-100 text-green-800 mb-4">
                      Verified Student
                    </Badge>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setShowPortfolioSetup(true)}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Update Portfolio
                    </Button>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-slate-700">
                        Email
                      </label>
                      <p className="text-slate-600">john.doe@mit.edu</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700">
                        University
                      </label>
                      <p className="text-slate-600">
                        Massachusetts Institute of Technology
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700">
                        Major
                      </label>
                      <p className="text-slate-600">Computer Science</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        Your Skills
                        {studentSkills.length > 0 && (
                          <Badge className="bg-blue-100 text-blue-800">
                            AI Detected
                          </Badge>
                        )}
                      </label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {studentSkills.length > 0 ? (
                          studentSkills.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-slate-500 text-sm">
                            No skills detected yet. Click "Update Portfolio" to upload your portfolio.
                          </p>
                        )}
                      </div>
                      {studentSkills.length > 0 && (
                        <p className="text-xs text-slate-500 mt-2">
                          These skills were automatically detected from your portfolio. Update your portfolio to refresh.
                        </p>
                      )}
                    </div>
                    <Button className="mt-4">Edit Profile</Button>
                  </CardContent>
                </Card>
              </div>

              {/* Portfolio Links */}
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio & Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <ExternalLink className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Portfolio Website</p>
                        <p className="text-xs text-slate-500">
                          johndoe-portfolio.com
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Visit
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-800 p-2 rounded-lg">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">GitHub</p>
                        <p className="text-xs text-slate-500">github.com/johndoe</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Visit
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-600 p-2 rounded-lg">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">LinkedIn</p>
                        <p className="text-xs text-slate-500">
                          linkedin.com/in/johndoe
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Visit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}