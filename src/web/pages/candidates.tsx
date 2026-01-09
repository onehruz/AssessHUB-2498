import { useState } from "react";
import DashboardLayout from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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

interface Candidate {
  id: string;
  name: string;
  email: string;
  test: string;
  status: "invited" | "started" | "completed";
  score?: number;
  deadline?: string;
  invitedAt: string;
}

const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex@example.com",
    test: "Frontend Developer Assessment",
    status: "completed",
    score: 85,
    invitedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah.chen@company.io",
    test: "Product Manager Skills Test",
    status: "started",
    deadline: "2024-01-25",
    invitedAt: "2024-01-18",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "m.brown@email.com",
    test: "Senior Backend Engineer",
    status: "invited",
    deadline: "2024-01-30",
    invitedAt: "2024-01-19",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.d@startup.co",
    test: "UX Designer Evaluation",
    status: "completed",
    score: 92,
    invitedAt: "2024-01-10",
  },
  {
    id: "5",
    name: "James Wilson",
    email: "jwilson@corp.com",
    test: "Frontend Developer Assessment",
    status: "completed",
    score: 68,
    invitedAt: "2024-01-12",
  },
];

const mockTests = [
  "Frontend Developer Assessment",
  "Product Manager Skills Test",
  "Senior Backend Engineer",
  "UX Designer Evaluation",
  "Data Analyst Technical Test",
];

export default function Candidates() {
  const [candidates] = useState<Candidate[]>(mockCandidates);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState("");
  const [inviteEmails, setInviteEmails] = useState("");
  const [deadline, setDeadline] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.test.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleInvite = () => {
    // Mock invite
    setIsInviteOpen(false);
    setInviteEmails("");
    setSelectedTest("");
    setDeadline("");
  };

  const handleGenerateLink = () => {
    setGeneratedLink(`https://assesshub.io/test/${Date.now().toString(36)}`);
  };

  const exportToCsv = () => {
    const headers = ["Name", "Email", "Test", "Status", "Score", "Invited At"];
    const rows = candidates.map((c) => [
      c.name,
      c.email,
      c.test,
      c.status,
      c.score?.toString() || "",
      c.invitedAt,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "candidates.csv";
    a.click();
  };

  const getStatusBadge = (status: Candidate["status"], score?: number) => {
    switch (status) {
      case "completed":
        return (
          <Badge
            className={
              score && score >= 70
                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                : "bg-amber-100 text-amber-700 hover:bg-amber-100"
            }
          >
            Completed
          </Badge>
        );
      case "started":
        return (
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
            In Progress
          </Badge>
        );
      case "invited":
        return (
          <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">
            Invited
          </Badge>
        );
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Candidates</h1>
            <p className="text-muted-foreground mt-1">
              Manage candidate invitations and track progress
            </p>
          </div>
          <div className="flex gap-2">
            {/* Generate Link Dialog */}
            <Dialog open={isLinkOpen} onOpenChange={setIsLinkOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Get Link
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Generate Test Link</DialogTitle>
                  <DialogDescription>
                    Create a shareable link for candidates to access the test
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Select Test</Label>
                    <Select value={selectedTest} onValueChange={setSelectedTest}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Choose a test" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTests.map((test) => (
                          <SelectItem key={test} value={test}>
                            {test}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {!generatedLink ? (
                    <Button
                      className="w-full"
                      onClick={handleGenerateLink}
                      disabled={!selectedTest}
                    >
                      Generate Link
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input
                          value={generatedLink}
                          readOnly
                          className="rounded-xl bg-muted"
                        />
                        <Button
                          variant="outline"
                          onClick={() => navigator.clipboard.writeText(generatedLink)}
                        >
                          Copy
                        </Button>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          setGeneratedLink("");
                          setSelectedTest("");
                        }}
                      >
                        Generate Another
                      </Button>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            {/* Invite Dialog */}
            <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <PlusIcon className="w-4 h-4" />
                  Invite Candidates
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Invite Candidates</DialogTitle>
                  <DialogDescription>
                    Send email invitations to candidates
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Select Test *</Label>
                    <Select value={selectedTest} onValueChange={setSelectedTest}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Choose a test" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTests.map((test) => (
                          <SelectItem key={test} value={test}>
                            {test}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Email Addresses *</Label>
                    <Textarea
                      placeholder="Enter email addresses (one per line for bulk invite)"
                      value={inviteEmails}
                      onChange={(e) => setInviteEmails(e.target.value)}
                      className="rounded-xl min-h-24"
                    />
                    <p className="text-xs text-muted-foreground">
                      Separate multiple emails with a new line
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Deadline (optional)</Label>
                    <Input
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setIsInviteOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleInvite}
                      disabled={!selectedTest || !inviteEmails.trim()}
                    >
                      Send Invites
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, or test..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-xl"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40 rounded-xl">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="invited">Invited</SelectItem>
                  <SelectItem value="started">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={exportToCsv} className="gap-2">
                <DownloadIcon className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Candidates Table */}
        <Card className="border-0 shadow-md shadow-black/5">
          <CardHeader className="pb-0">
            <CardTitle className="text-lg">
              {filteredCandidates.length} Candidate{filteredCandidates.length !== 1 && "s"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pt-4">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Candidate</TableHead>
                  <TableHead>Test</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCandidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">{candidate.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{candidate.test}</span>
                    </TableCell>
                    <TableCell>{getStatusBadge(candidate.status, candidate.score)}</TableCell>
                    <TableCell>
                      {candidate.score !== undefined ? (
                        <span
                          className={`font-semibold ${
                            candidate.score >= 70 ? "text-emerald-600" : "text-amber-600"
                          }`}
                        >
                          {candidate.score}%
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {candidate.deadline ? (
                        <span className="text-sm">
                          {new Date(candidate.deadline).toLocaleDateString()}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        {candidate.status === "completed" && (
                          <Button variant="ghost" size="sm">
                            View Results
                          </Button>
                        )}
                        {candidate.status === "invited" && (
                          <Button variant="ghost" size="sm">
                            Resend
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredCandidates.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No candidates found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function LinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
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
