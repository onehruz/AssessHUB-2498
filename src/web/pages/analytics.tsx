import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const testStats = [
  { name: "Frontend Developer Assessment", completed: 34, total: 40, avgScore: 78 },
  { name: "Product Manager Skills Test", completed: 28, total: 32, avgScore: 72 },
  { name: "UX Designer Evaluation", completed: 15, total: 18, avgScore: 81 },
  { name: "Senior Backend Engineer", completed: 8, total: 12, avgScore: 65 },
];

const topCandidates = [
  { rank: 1, name: "Emily Davis", test: "UX Designer Evaluation", score: 92 },
  { rank: 2, name: "Alex Johnson", test: "Frontend Developer Assessment", score: 85 },
  { rank: 3, name: "Sarah Chen", test: "Product Manager Skills Test", score: 72 },
  { rank: 4, name: "Michael Brown", test: "Frontend Developer Assessment", score: 70 },
  { rank: 5, name: "James Wilson", test: "Frontend Developer Assessment", score: 68 },
];

const passFailData = {
  passed: 65,
  failed: 20,
  pending: 4,
};

export default function Analytics() {
  const totalAssessments = passFailData.passed + passFailData.failed + passFailData.pending;
  const passRate = Math.round((passFailData.passed / (passFailData.passed + passFailData.failed)) * 100);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Track performance and trends across your assessments
          </p>
        </div>

        {/* Pass/Fail Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="border-0 shadow-md shadow-black/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Pass/Fail Distribution</h3>
                <span className="text-sm text-muted-foreground">{totalAssessments} total</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-emerald-600 font-medium">Passed</span>
                    <span>{passFailData.passed}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(passFailData.passed / totalAssessments) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-red-600 font-medium">Failed</span>
                    <span>{passFailData.failed}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${(passFailData.failed / totalAssessments) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-amber-600 font-medium">Pending Review</span>
                    <span>{passFailData.pending}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(passFailData.pending / totalAssessments) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md shadow-black/5">
            <CardContent className="p-6 flex flex-col justify-center h-full">
              <div className="text-center">
                <p className="text-5xl font-bold text-primary">{passRate}%</p>
                <p className="text-muted-foreground mt-2">Overall Pass Rate</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md shadow-black/5">
            <CardContent className="p-6 flex flex-col justify-center h-full">
              <div className="text-center">
                <p className="text-5xl font-bold">
                  {Math.round(testStats.reduce((a, t) => a + t.avgScore, 0) / testStats.length)}%
                </p>
                <p className="text-muted-foreground mt-2">Average Score</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Test Completion Rates */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardHeader>
            <CardTitle className="text-lg">Test Completion Rate & Average Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {testStats.map((test) => {
                const completionRate = Math.round((test.completed / test.total) * 100);
                return (
                  <div key={test.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm truncate max-w-[60%]">{test.name}</span>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">
                          {test.completed}/{test.total} completed
                        </span>
                        <Badge
                          className={
                            test.avgScore >= 70
                              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                              : "bg-amber-100 text-amber-700 hover:bg-amber-100"
                          }
                        >
                          Avg: {test.avgScore}%
                        </Badge>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{completionRate}% completion rate</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Candidates */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardHeader>
            <CardTitle className="text-lg">Top Candidates</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-16">Rank</TableHead>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Test</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topCandidates.map((candidate) => (
                  <TableRow key={candidate.rank}>
                    <TableCell>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          candidate.rank === 1
                            ? "bg-amber-100 text-amber-700"
                            : candidate.rank === 2
                            ? "bg-gray-100 text-gray-600"
                            : candidate.rank === 3
                            ? "bg-orange-100 text-orange-700"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {candidate.rank}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{candidate.name}</TableCell>
                    <TableCell className="text-muted-foreground">{candidate.test}</TableCell>
                    <TableCell className="text-right">
                      <span
                        className={`font-semibold ${
                          candidate.score >= 70 ? "text-emerald-600" : "text-amber-600"
                        }`}
                      >
                        {candidate.score}%
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
