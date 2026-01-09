import { useState } from "react";
import { Link } from "wouter";
import DashboardLayout from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Result {
  id: string;
  candidateName: string;
  candidateEmail: string;
  testTitle: string;
  score: number;
  passingScore: number;
  status: "passed" | "failed" | "pending";
  completedAt: string;
  timeSpent: number;
  answers: {
    questionId: string;
    question: string;
    type: "multiple-choice" | "short-text";
    answer: string;
    correctAnswer?: string;
    isCorrect?: boolean;
    score?: number;
    maxScore: number;
    reviewComment?: string;
  }[];
}

const mockResults: Result[] = [
  {
    id: "1",
    candidateName: "Alex Johnson",
    candidateEmail: "alex@example.com",
    testTitle: "Frontend Developer Assessment",
    score: 85,
    passingScore: 70,
    status: "passed",
    completedAt: "2024-01-20T14:30:00",
    timeSpent: 38,
    answers: [
      {
        questionId: "1",
        question: "What is the correct way to create a functional component in React?",
        type: "multiple-choice",
        answer: "function MyComponent() { return <div />; }",
        correctAnswer: "function MyComponent() { return <div />; }",
        isCorrect: true,
        score: 10,
        maxScore: 10,
      },
      {
        questionId: "2",
        question: "Which hook is used to manage state in a functional component?",
        type: "multiple-choice",
        answer: "useState",
        correctAnswer: "useState",
        isCorrect: true,
        score: 10,
        maxScore: 10,
      },
      {
        questionId: "3",
        question: "Explain the difference between 'props' and 'state' in React.",
        type: "short-text",
        answer: "Props are immutable data passed from parent to child components. State is mutable data managed within a component. Props are for configuration, state is for dynamic data that changes over time.",
        maxScore: 20,
        score: 18,
        reviewComment: "Good explanation but could mention more about state updates.",
      },
    ],
  },
  {
    id: "2",
    candidateName: "Sarah Chen",
    candidateEmail: "sarah.chen@company.io",
    testTitle: "Product Manager Skills Test",
    score: 72,
    passingScore: 70,
    status: "passed",
    completedAt: "2024-01-19T16:45:00",
    timeSpent: 52,
    answers: [],
  },
  {
    id: "3",
    candidateName: "James Wilson",
    candidateEmail: "jwilson@corp.com",
    testTitle: "Frontend Developer Assessment",
    score: 58,
    passingScore: 70,
    status: "failed",
    completedAt: "2024-01-18T11:20:00",
    timeSpent: 44,
    answers: [],
  },
  {
    id: "4",
    candidateName: "Emily Davis",
    candidateEmail: "emily.d@startup.co",
    testTitle: "UX Designer Evaluation",
    score: 0,
    passingScore: 70,
    status: "pending",
    completedAt: "2024-01-20T09:15:00",
    timeSpent: 35,
    answers: [
      {
        questionId: "1",
        question: "Describe your design process for a new feature.",
        type: "short-text",
        answer: "I start with user research and interviews to understand pain points. Then I create wireframes and iterate based on feedback. I use Figma for high-fidelity mockups and prototype for usability testing.",
        maxScore: 25,
      },
    ],
  },
];

export default function Results() {
  const [results] = useState<Result[]>(mockResults);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedResult, setSelectedResult] = useState<Result | null>(null);
  const [reviewingAnswer, setReviewingAnswer] = useState<number | null>(null);
  const [manualScore, setManualScore] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  const filteredResults = results.filter((r) => {
    const matchesSearch =
      r.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.candidateEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.testTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const exportToCsv = () => {
    const headers = ["Candidate", "Email", "Test", "Score", "Status", "Completed At"];
    const rows = results.map((r) => [
      r.candidateName,
      r.candidateEmail,
      r.testTitle,
      `${r.score}%`,
      r.status,
      new Date(r.completedAt).toLocaleString(),
    ]);
    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "results.csv";
    a.click();
  };

  const getStatusBadge = (status: Result["status"]) => {
    switch (status) {
      case "passed":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Passed</Badge>;
      case "failed":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Failed</Badge>;
      case "pending":
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Needs Review</Badge>;
    }
  };

  const handleSaveReview = () => {
    // Mock save
    setReviewingAnswer(null);
    setManualScore("");
    setReviewComment("");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Results</h1>
            <p className="text-muted-foreground mt-1">
              Review and evaluate assessment submissions
            </p>
          </div>
          <Button variant="outline" onClick={exportToCsv} className="gap-2">
            <DownloadIcon className="w-4 h-4" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by candidate, email, or test..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48 rounded-xl">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="passed">Passed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="pending">Needs Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardHeader className="pb-0">
            <CardTitle className="text-lg">
              {filteredResults.length} Result{filteredResults.length !== 1 && "s"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pt-4">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Candidate</TableHead>
                  <TableHead>Test</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time Spent</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResults.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{result.candidateName}</p>
                        <p className="text-sm text-muted-foreground">{result.candidateEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{result.testTitle}</span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-semibold ${
                          result.score >= result.passingScore
                            ? "text-emerald-600"
                            : result.status === "pending"
                            ? "text-muted-foreground"
                            : "text-red-600"
                        }`}
                      >
                        {result.status === "pending" ? "—" : `${result.score}%`}
                      </span>
                    </TableCell>
                    <TableCell>{getStatusBadge(result.status)}</TableCell>
                    <TableCell>
                      <span className="text-sm">{result.timeSpent} min</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {new Date(result.completedAt).toLocaleDateString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedResult(result)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredResults.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No results found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Result Detail Dialog */}
      <Dialog open={!!selectedResult} onOpenChange={() => setSelectedResult(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          {selectedResult && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <span>{selectedResult.candidateName}</span>
                  {getStatusBadge(selectedResult.status)}
                </DialogTitle>
                <div className="text-sm text-muted-foreground">
                  {selectedResult.testTitle} • Completed{" "}
                  {new Date(selectedResult.completedAt).toLocaleString()}
                </div>
              </DialogHeader>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-4 py-4">
                <div className="text-center p-4 bg-muted rounded-xl">
                  <p className="text-2xl font-bold">
                    {selectedResult.status === "pending" ? "—" : `${selectedResult.score}%`}
                  </p>
                  <p className="text-sm text-muted-foreground">Score</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-xl">
                  <p className="text-2xl font-bold">{selectedResult.passingScore}%</p>
                  <p className="text-sm text-muted-foreground">Passing Score</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-xl">
                  <p className="text-2xl font-bold">{selectedResult.timeSpent} min</p>
                  <p className="text-sm text-muted-foreground">Time Spent</p>
                </div>
              </div>

              {/* Answers */}
              <div className="space-y-4">
                <h3 className="font-semibold">Answers</h3>
                {selectedResult.answers.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    Detailed answers not available for this result.
                  </p>
                ) : (
                  selectedResult.answers.map((answer, index) => (
                    <Card key={answer.questionId} className="border shadow-none">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                Q{index + 1}
                              </Badge>
                              {answer.type === "multiple-choice" && (
                                <Badge
                                  className={
                                    answer.isCorrect
                                      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                                      : "bg-red-100 text-red-700 hover:bg-red-100"
                                  }
                                >
                                  {answer.isCorrect ? "Correct" : "Incorrect"}
                                </Badge>
                              )}
                              {answer.type === "short-text" && answer.score === undefined && (
                                <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                                  Needs Review
                                </Badge>
                              )}
                            </div>
                            <p className="font-medium text-sm">{answer.question}</p>
                          </div>
                          <div className="text-right text-sm">
                            <span className="font-semibold">
                              {answer.score !== undefined ? answer.score : "—"}
                            </span>
                            <span className="text-muted-foreground">/{answer.maxScore}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="p-3 bg-muted rounded-lg">
                            <p className="text-xs text-muted-foreground mb-1">Candidate's Answer</p>
                            <p className="text-sm">{answer.answer}</p>
                          </div>

                          {answer.type === "multiple-choice" && answer.correctAnswer && !answer.isCorrect && (
                            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                              <p className="text-xs text-emerald-600 mb-1">Correct Answer</p>
                              <p className="text-sm text-emerald-700">{answer.correctAnswer}</p>
                            </div>
                          )}

                          {answer.reviewComment && (
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-xs text-blue-600 mb-1">Reviewer Comment</p>
                              <p className="text-sm text-blue-700">{answer.reviewComment}</p>
                            </div>
                          )}

                          {/* Review form for short text */}
                          {answer.type === "short-text" && answer.score === undefined && (
                            <>
                              {reviewingAnswer === index ? (
                                <div className="space-y-3 pt-2">
                                  <div className="flex gap-4">
                                    <div className="space-y-1">
                                      <Label>Score (max {answer.maxScore})</Label>
                                      <Input
                                        type="number"
                                        min="0"
                                        max={answer.maxScore}
                                        value={manualScore}
                                        onChange={(e) => setManualScore(e.target.value)}
                                        className="w-24 rounded-xl"
                                      />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                      <Label>Comment (optional)</Label>
                                      <Textarea
                                        value={reviewComment}
                                        onChange={(e) => setReviewComment(e.target.value)}
                                        className="rounded-xl h-10"
                                        placeholder="Add feedback..."
                                      />
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button size="sm" onClick={handleSaveReview}>
                                      Save Score
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => setReviewingAnswer(null)}
                                    >
                                      Cancel
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setReviewingAnswer(index)}
                                >
                                  Add Score & Review
                                </Button>
                              )}
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}
