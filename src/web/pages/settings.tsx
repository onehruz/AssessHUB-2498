import { useState } from "react";
import DashboardLayout from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  status: "active" | "pending";
}

const mockTeamMembers: TeamMember[] = [
  { id: "1", name: "Jane Smith", email: "jane@acme.com", role: "admin", status: "active" },
  { id: "2", name: "John Doe", email: "john@acme.com", role: "member", status: "active" },
  { id: "3", name: "Sarah Wilson", email: "sarah@acme.com", role: "member", status: "pending" },
];

const timezones = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "Europe/London", label: "Greenwich Mean Time (GMT)" },
  { value: "Europe/Paris", label: "Central European Time (CET)" },
  { value: "Asia/Tokyo", label: "Japan Standard Time (JST)" },
  { value: "Asia/Singapore", label: "Singapore Time (SGT)" },
];

export default function Settings() {
  const [companyName, setCompanyName] = useState("Acme Inc");
  const [companyWebsite, setCompanyWebsite] = useState("https://acme.com");
  const [timezone, setTimezone] = useState("America/New_York");
  const [inviteEmail, setInviteEmailTemplate] = useState(
    "Hi {candidate_name},\n\nYou've been invited to take the {test_name} assessment.\n\nClick the link below to begin:\n{test_link}\n\nGood luck!\n\n{company_name}"
  );
  const [completionEmail, setCompletionEmailTemplate] = useState(
    "Hi {candidate_name},\n\nThank you for completing the {test_name} assessment.\n\nWe'll review your submission and get back to you soon.\n\nBest regards,\n{company_name}"
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<"admin" | "member">("member");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSaving(false);
  };

  const handleInviteMember = () => {
    if (!newMemberEmail) return;
    setTeamMembers([
      ...teamMembers,
      {
        id: Date.now().toString(),
        name: newMemberEmail.split("@")[0],
        email: newMemberEmail,
        role: newMemberRole,
        status: "pending",
      },
    ]);
    setNewMemberEmail("");
    setNewMemberRole("member");
    setIsInviteOpen(false);
  };

  const handleRemoveMember = (id: string) => {
    setTeamMembers(teamMembers.filter((m) => m.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your workspace settings and team
          </p>
        </div>

        <Tabs defaultValue="company" className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="company" className="rounded-lg">Company</TabsTrigger>
            <TabsTrigger value="emails" className="rounded-lg">Email Templates</TabsTrigger>
            <TabsTrigger value="team" className="rounded-lg">Team</TabsTrigger>
          </TabsList>

          {/* Company Settings */}
          <TabsContent value="company" className="space-y-6">
            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
                <CardDescription>Basic details about your company</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyWebsite">Website</Label>
                    <Input
                      id="companyWebsite"
                      type="url"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger className="rounded-xl sm:w-80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Used for scheduling deadlines and displaying timestamps
                  </p>
                </div>

                <div className="pt-4">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Email Templates */}
          <TabsContent value="emails" className="space-y-6">
            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader>
                <CardTitle>Invitation Email</CardTitle>
                <CardDescription>
                  Sent when you invite a candidate to take a test
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={inviteEmail}
                  onChange={(e) => setInviteEmailTemplate(e.target.value)}
                  className="rounded-xl min-h-40 font-mono text-sm"
                />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{"{candidate_name}"}</Badge>
                  <Badge variant="outline">{"{test_name}"}</Badge>
                  <Badge variant="outline">{"{test_link}"}</Badge>
                  <Badge variant="outline">{"{company_name}"}</Badge>
                  <Badge variant="outline">{"{deadline}"}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader>
                <CardTitle>Completion Email</CardTitle>
                <CardDescription>
                  Sent when a candidate completes their assessment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={completionEmail}
                  onChange={(e) => setCompletionEmailTemplate(e.target.value)}
                  className="rounded-xl min-h-40 font-mono text-sm"
                />
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{"{candidate_name}"}</Badge>
                  <Badge variant="outline">{"{test_name}"}</Badge>
                  <Badge variant="outline">{"{company_name}"}</Badge>
                </div>
                <div className="pt-2">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Templates"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team */}
          <TabsContent value="team" className="space-y-6">
            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>
                    Manage who has access to your workspace
                  </CardDescription>
                </div>
                <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <PlusIcon className="w-4 h-4" />
                      Invite
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Invite Team Member</DialogTitle>
                      <DialogDescription>
                        Send an invitation to join your workspace
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input
                          type="email"
                          placeholder="colleague@company.com"
                          value={newMemberEmail}
                          onChange={(e) => setNewMemberEmail(e.target.value)}
                          className="rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Role</Label>
                        <Select
                          value={newMemberRole}
                          onValueChange={(v: "admin" | "member") => setNewMemberRole(v)}
                        >
                          <SelectTrigger className="rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admin">Admin (full access)</SelectItem>
                            <SelectItem value="member">Member (view & create tests)</SelectItem>
                          </SelectContent>
                        </Select>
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
                          onClick={handleInviteMember}
                          disabled={!newMemberEmail}
                        >
                          Send Invite
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Member</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-sm font-semibold text-primary">
                                {member.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-sm text-muted-foreground">{member.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              member.role === "admin"
                                ? "border-primary text-primary"
                                : ""
                            }
                          >
                            {member.role === "admin" ? "Admin" : "Member"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {member.status === "active" ? (
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                              Active
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {member.id !== "1" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                              onClick={() => handleRemoveMember(member.id)}
                            >
                              Remove
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
