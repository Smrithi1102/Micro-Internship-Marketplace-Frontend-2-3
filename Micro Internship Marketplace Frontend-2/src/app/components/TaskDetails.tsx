import { useParams, Link, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import {
  Briefcase,
  DollarSign,
  Clock,
  Users,
  CheckCircle,
  Calendar,
  ArrowLeft,
  Building2,
  AlertCircle,
} from "lucide-react";
import { mockTasks } from "../data/mockData";
import { toast } from "sonner";

export function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = mockTasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-12 text-center">
            <AlertCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Task Not Found</h2>
            <p className="text-slate-600 mb-6">
              The task you're looking for doesn't exist or has been removed.
            </p>
            <Button asChild>
              <Link to="/marketplace">Browse All Tasks</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleApply = () => {
    toast.success("Application submitted successfully!", {
      description: "The company will review your application and get back to you.",
    });
  };

  const applicantsPercentage = (task.applicants / task.maxApplicants) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
              {task.companyLogo}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold">{task.title}</h1>
                {task.verified && (
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                )}
              </div>
              <p className="text-lg text-slate-600 flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                {task.company}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">
                ₹{task.payment}
              </div>
              <div className="text-sm text-slate-500">
                Net: ₹{(task.payment * 0.95).toFixed(0)} (5% fee)
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Information */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Duration</span>
                    </div>
                    <p className="font-semibold">{task.duration}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Deadline</span>
                    </div>
                    <p className="font-semibold">{task.deadline}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Positions</span>
                    </div>
                    <p className="font-semibold">{task.maxApplicants}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-sm">Category</span>
                    </div>
                    <Badge>{task.category}</Badge>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-slate-600 mb-1">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">Difficulty</span>
                    </div>
                    <Badge className={
                      task.difficulty === "Hard" ? "bg-red-100 text-red-800 border-red-200" :
                      task.difficulty === "Medium" ? "bg-blue-100 text-blue-800 border-blue-200" :
                      "bg-green-100 text-green-800 border-green-200"
                    } variant="outline">{task.difficulty}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Task Description</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 leading-relaxed">
                  {task.description}
                </p>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {task.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {task.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Payment Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Task Payment</span>
                    <span className="font-semibold">₹{task.payment}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600">
                      Platform Commission (5%)
                    </span>
                    <span className="text-slate-600">
                      -₹{(task.payment * 0.05).toFixed(2)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">You Receive</span>
                    <span className="text-2xl font-bold text-green-600">
                      ₹{(task.payment * 0.95).toFixed(2)}
                    </span>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
                    <p className="text-blue-900">
                      <strong>Note:</strong> The 5% commission helps maintain a
                      secure, verified platform with payment protection and
                      dispute resolution.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Application Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Apply for this Task</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Applicants</span>
                      <span className="font-semibold">
                        {task.applicants} / {task.maxApplicants}
                      </span>
                    </div>
                    <Progress value={applicantsPercentage} />
                  </div>
                  <Button className="w-full" size="lg" onClick={handleApply}>
                    Apply Now
                  </Button>
                  <p className="text-xs text-slate-500 text-center">
                    Applications close on {task.deadline}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About the Company</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {task.companyLogo}
                    </div>
                    <div>
                      <p className="font-semibold">{task.company}</p>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-slate-600">
                          Verified Company
                        </span>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-slate-600 mb-2">Posted on</p>
                    <p className="font-semibold">{task.postedDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2">Total Tasks</p>
                    <p className="font-semibold">12 active</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust & Safety */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Trust & Safety</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">
                      Verified task provider
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">
                      Secure payment processing
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">
                      Dispute resolution available
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">
                      Transparent commission (5%)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Similar Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Similar Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTasks
                    .filter((t) => t.id !== task.id && t.category === task.category)
                    .slice(0, 2)
                    .map((similarTask) => (
                      <Link
                        key={similarTask.id}
                        to={`/task/${similarTask.id}`}
                        className="block p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <p className="font-semibold text-sm mb-1">
                          {similarTask.title}
                        </p>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">
                            {similarTask.company}
                          </span>
                          <span className="text-green-600 font-semibold">
                            ₹{similarTask.payment}
                          </span>
                        </div>
                      </Link>
                    ))}
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/marketplace">View All Tasks</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
