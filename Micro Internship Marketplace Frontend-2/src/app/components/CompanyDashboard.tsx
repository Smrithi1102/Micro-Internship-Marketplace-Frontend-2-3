import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Briefcase,
  Users,
  DollarSign,
  CheckCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Award,
  Star
} from "lucide-react";
import { mockCompanyTasks, mockUsers } from "../data/mockData";

export function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);

  // Calculate stats
  const activeTasks = mockCompanyTasks.length;
  const totalApplicants = mockCompanyTasks.reduce(
    (sum, task) => sum + task.applicants,
    0
  );
  const totalBudget = mockCompanyTasks.reduce(
    (sum, task) => sum + task.payment,
    0
  );
  const platformFee = totalBudget * 0.05;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Company Dashboard</h1>
              <p className="text-green-100">
                Manage your tasks and connect with talented students
              </p>
            </div>
            <Button
              className="bg-white text-green-700 hover:bg-green-50"
              onClick={() => setShowNewTaskForm(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Post New Task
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
                  <p className="text-sm text-slate-600 mb-1">Active Tasks</p>
                  <p className="text-2xl font-bold">{activeTasks}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Applicants</p>
                  <p className="text-2xl font-bold">{totalApplicants}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Budget</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{totalBudget}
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
                  <p className="text-sm text-slate-600 mb-1">Platform Fee (5%)</p>
                  <p className="text-2xl font-bold">₹{platformFee.toFixed(0)}</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* New Task Form Modal */}
        {showNewTaskForm && (
          <Card className="mb-8 border-2 border-green-500">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Post New Task</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNewTaskForm(false)}
                >
                  Cancel
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Task Title</Label>
                    <Input id="title" placeholder="e.g., Social Media Manager" />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" placeholder="e.g., Marketing" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the task requirements and objectives..."
                    rows={4}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="payment">Payment (₹)</Label>
                    <Input
                      id="payment"
                      type="number"
                      placeholder="300"
                      min="0"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      5% platform fee applies
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" placeholder="e.g., 2 weeks" />
                  </div>
                  <div>
                    <Label htmlFor="maxApplicants">Max Applicants</Label>
                    <Input
                      id="maxApplicants"
                      type="number"
                      placeholder="5"
                      min="1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="skills">Required Skills (comma-separated)</Label>
                  <Input
                    id="skills"
                    placeholder="e.g., Python, Data Analysis, Communication"
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Application Deadline</Label>
                  <Input id="deadline" type="date" />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Post Task
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowNewTaskForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">My Tasks</TabsTrigger>
            <TabsTrigger value="applicants">Applicants</TabsTrigger>
            <TabsTrigger value="talent">Talent Discovery</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Active Tasks Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Active Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockCompanyTasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{task.title}</h3>
                          <span className="text-green-600 font-semibold">
                            ₹{task.payment}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">
                            {task.applicants}/{task.maxApplicants} applicants
                          </span>
                          <Badge variant="outline">{task.category}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Tasks
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          New applicant for Social Media Content Creation
                        </p>
                        <p className="text-xs text-slate-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          Task "Customer Support" was completed
                        </p>
                        <p className="text-xs text-slate-500">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-purple-100 p-2 rounded-full">
                        <Briefcase className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          New task "Social Media Content Creation" posted
                        </p>
                        <p className="text-xs text-slate-500">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Information */}
            <Card>
              <CardHeader>
                <CardTitle>Payment & Commission Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Total Budget</p>
                    <p className="text-2xl font-bold mb-2">₹{totalBudget}</p>
                    <p className="text-xs text-slate-500">
                      Amount allocated to active tasks
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">
                      Platform Fee (5%)
                    </p>
                    <p className="text-2xl font-bold mb-2">
                      ₹{platformFee.toFixed(2)}
                    </p>
                    <p className="text-xs text-slate-500">
                      Includes verification & security
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">
                      Student Receives
                    </p>
                    <p className="text-2xl font-bold mb-2">
                      ₹{(totalBudget - platformFee).toFixed(0)}
                    </p>
                    <p className="text-xs text-slate-500">
                      Net payment to students
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks Tab */}
          <TabsContent value="tasks">
            <Card>
              <CardHeader>
                <CardTitle>Manage Your Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCompanyTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">
                              {task.title}
                            </h3>
                            {task.verified && (
                              <CheckCircle className="w-5 h-5 text-blue-600" />
                            )}
                          </div>
                          <p className="text-slate-600 text-sm mb-3">
                            {task.description}
                          </p>
                          <div className="flex flex-wrap gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {task.applicants}/{task.maxApplicants} applicants
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              ₹{task.payment}
                            </span>
                            <Badge variant="outline">{task.category}</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applicants Tab */}
          <TabsContent value="applicants">
            <Card>
              <CardHeader>
                <CardTitle>Review Applicants</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">
                      Social Media Content Creation
                    </h3>
                    <div className="space-y-3">
                      {[
                        {
                          name: "Sarah Johnson",
                          university: "MIT",
                          skills: ["Social Media", "Canva", "Content Creation"],
                        },
                        {
                          name: "Michael Chen",
                          university: "Stanford",
                          skills: ["Marketing", "Adobe Suite", "Copywriting"],
                        },
                        {
                          name: "Emma Davis",
                          university: "Harvard",
                          skills: ["Social Media", "Analytics", "Design"],
                        },
                      ].map((applicant, idx) => (
                        <div
                          key={idx}
                          className="p-4 border rounded-lg flex items-center justify-between hover:bg-slate-50"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                              {applicant.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <div>
                              <p className="font-semibold">{applicant.name}</p>
                              <p className="text-sm text-slate-600">
                                {applicant.university}
                              </p>
                              <div className="flex gap-2 mt-1">
                                {applicant.skills.slice(0, 2).map((skill) => (
                                  <Badge
                                    key={skill}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              View Profile
                            </Button>
                            <Button size="sm">Accept</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Talent Discovery Tab */}
          <TabsContent value="talent">
            <div className="space-y-6">
              {/* Highlighted Section: Top Hard-Level Performers */}
              <Card className="border-2 border-amber-400 bg-gradient-to-r from-amber-50 to-orange-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-500" />
                    Top Hard-Level Performers (Hireable Talent)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {mockUsers
                      .filter((u) => u.hireableTalent)
                      .map((user) => (
                        <div
                          key={user.id}
                          className="p-4 bg-white rounded-lg shadow-sm border border-amber-100 flex items-start gap-4"
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
                            {user.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-slate-900">{user.name}</h3>
                                <p className="text-sm text-slate-600">{user.university} • {user.major}</p>
                              </div>
                              <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded text-xs font-semibold">
                                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                                {user.rating}
                              </div>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {user.badges.map((badge) => (
                                <Badge key={badge} className={badge === "Hireable Talent" ? "bg-amber-100 text-amber-800 border-amber-300" : "bg-blue-50 text-blue-700"}>
                                  {badge === "Hireable Talent" && <Award className="w-3 h-3 mr-1" />}
                                  {badge}
                                </Badge>
                              ))}
                            </div>
                            <div className="mt-3 pt-3 border-t flex text-sm">
                              <div className="bg-slate-50 border px-3 py-1.5 rounded-md flex gap-2 items-center">
                                <span className="font-semibold text-slate-900">{user.completedTasks.Hard}</span>
                                <span className="text-slate-600">Hard Tasks Completed</span>
                              </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                              <Button className="flex-1 bg-amber-600 hover:bg-amber-700" onClick={() => window.open('mailto:student@example.com?subject=Interview%20Invitation')}>Invite to Interview</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* All Talent Directory */}
              <Card>
                <CardHeader>
                  <CardTitle>Browse All Candidates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockUsers.map((user) => (
                      <div key={user.id} className="p-4 border rounded-lg hover:bg-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-700 font-semibold shrink-0">
                            {user.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-slate-600">{user.skills.slice(0, 3).join(", ")}</p>
                          </div>
                        </div>
                        <div className="flex gap-4 items-center w-full md:w-auto justify-between md:justify-end">
                           <div className="flex gap-2">
                             <Badge variant="outline" className="border-green-200 bg-green-50 text-green-700">{user.completedTasks.Easy} Easy</Badge>
                             <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">{user.completedTasks.Medium} Medium</Badge>
                             <Badge variant="outline" className="border-red-200 bg-red-50 text-red-700">{user.completedTasks.Hard} Hard</Badge>
                           </div>
                           <Button variant="ghost" size="sm">View Profile</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Company Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">Company Information</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input id="companyName" defaultValue="TechStart Inc." />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        defaultValue="https://techstart.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        defaultValue="We are a growing tech startup focused on innovative solutions."
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="font-semibold mb-4">Verification Status</h3>
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-900">
                        Verified Company
                      </span>
                    </div>
                    <p className="text-sm text-green-800">
                      Your company has been verified and can post tasks on the
                      platform.
                    </p>
                  </div>
                </div>

                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}