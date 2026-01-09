import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  {
    title: "Total Tests Created",
    value: "12",
    change: "+2 this week",
    changeType: "positive" as const,
    icon: ClipboardIcon,
  },
  {
    title: "Candidates Invited",
    value: "247",
    change: "+34 this week",
    changeType: "positive" as const,
    icon: UsersIcon,
  },
  {
    title: "Completed Assessments",
    value: "189",
    change: "76% completion rate",
    changeType: "neutral" as const,
    icon: CheckCircleIcon,
  },
  {
    title: "Average Score",
    value: "72%",
    change: "+5% vs last month",
    changeType: "positive" as const,
    icon: TrendingUpIcon,
  },
];

const recentActivity = [
  {
    id: 1,
    type: "completed",
    candidate: "Alex Johnson",
    test: "Frontend Developer Assessment",
    score: 85,
    time: "2 minutes ago",
  },
  {
    id: 2,
    type: "started",
    candidate: "Sarah Chen",
    test: "Product Manager Skills Test",
    time: "15 minutes ago",
  },
  {
    id: 3,
    type: "invited",
    candidate: "Michael Brown",
    test: "Senior Backend Engineer",
    time: "1 hour ago",
  },
  {
    id: 4,
    type: "completed",
    candidate: "Emily Davis",
    test: "UX Designer Evaluation",
    score: 92,
    time: "2 hours ago",
  },
  {
    id: 5,
    type: "published",
    test: "Data Analyst Technical Test",
    time: "3 hours ago",
  },
  {
    id: 6,
    type: "completed",
    candidate: "James Wilson",
    test: "Frontend Developer Assessment",
    score: 68,
    time: "4 hours ago",
  },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="animate-fade-in-up">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your assessments.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.title}
                className="border-0 shadow-md shadow-black/5 hover:shadow-lg transition-shadow animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold mt-2">{stat.value}</p>
                      <p
                        className={`text-xs mt-2 font-medium ${
                          stat.changeType === "positive"
                            ? "text-emerald-600"
                            : "text-muted-foreground"
                        }`}
                      >
                        {stat.change}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <Card className="border-0 shadow-md shadow-black/5 animate-fade-in-up-delay-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-muted/50 transition-colors"
                >
                  <ActivityIcon type={activity.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      {activity.type === "completed" && (
                        <>
                          <span className="font-semibold">{activity.candidate}</span>{" "}
                          completed{" "}
                          <span className="text-muted-foreground">{activity.test}</span>
                        </>
                      )}
                      {activity.type === "started" && (
                        <>
                          <span className="font-semibold">{activity.candidate}</span>{" "}
                          started{" "}
                          <span className="text-muted-foreground">{activity.test}</span>
                        </>
                      )}
                      {activity.type === "invited" && (
                        <>
                          <span className="font-semibold">{activity.candidate}</span>{" "}
                          was invited to{" "}
                          <span className="text-muted-foreground">{activity.test}</span>
                        </>
                      )}
                      {activity.type === "published" && (
                        <>
                          <span className="text-muted-foreground">{activity.test}</span>{" "}
                          was published
                        </>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                  {activity.score !== undefined && (
                    <Badge
                      variant={activity.score >= 70 ? "default" : "secondary"}
                      className={`${
                        activity.score >= 70
                          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                          : "bg-amber-100 text-amber-700 hover:bg-amber-100"
                      }`}
                    >
                      {activity.score}%
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function ActivityIcon({ type }: { type: string }) {
  const baseClass = "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0";
  
  switch (type) {
    case "completed":
      return (
        <div className={`${baseClass} bg-emerald-100`}>
          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      );
    case "started":
      return (
        <div className={`${baseClass} bg-blue-100`}>
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
    case "invited":
      return (
        <div className={`${baseClass} bg-purple-100`}>
          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      );
    case "published":
      return (
        <div className={`${baseClass} bg-amber-100`}>
          <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
    default:
      return null;
  }
}

function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function TrendingUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}
