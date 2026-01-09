import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: string;
  type: "multiple-choice" | "short-text";
  question: string;
  options?: string[];
  correctAnswer?: number;
}

const steps = [
  { id: 1, name: "Basic Info" },
  { id: 2, name: "Questions" },
  { id: 3, name: "Review" },
];

export default function TestCreate() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 1 - Basic Info
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimit, setTimeLimit] = useState("45");
  const [passingScore, setPassingScore] = useState("70");

  // Step 2 - Questions
  const [questions, setQuestions] = useState<Question[]>([]);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  // Drag state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newQuestions = [...questions];
    const draggedItem = newQuestions[draggedIndex];
    newQuestions.splice(draggedIndex, 1);
    newQuestions.splice(index, 0, draggedItem);
    setQuestions(newQuestions);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const addQuestion = (type: "multiple-choice" | "short-text") => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      type,
      question: "",
      ...(type === "multiple-choice" && {
        options: ["", "", "", ""],
        correctAnswer: 0,
      }),
    };
    setEditingQuestion(newQuestion);
  };

  const saveQuestion = () => {
    if (!editingQuestion) return;

    const existingIndex = questions.findIndex((q) => q.id === editingQuestion.id);
    if (existingIndex >= 0) {
      const newQuestions = [...questions];
      newQuestions[existingIndex] = editingQuestion;
      setQuestions(newQuestions);
    } else {
      setQuestions([...questions, editingQuestion]);
    }
    setEditingQuestion(null);
  };

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const handlePublish = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitting(false);
    setLocation("/tests");
  };

  const canProceed = () => {
    if (currentStep === 1) return title.trim() && timeLimit && passingScore;
    if (currentStep === 2) return questions.length > 0;
    return true;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 h-16 bg-card border-b border-border">
        <div className="h-full max-w-5xl mx-auto flex items-center justify-between px-4">
          <Link href="/tests">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeftIcon className="w-4 h-4" />
              Back to Tests
            </Button>
          </Link>

          <div className="flex items-center gap-2">
            {currentStep === 3 && (
              <>
                <Button variant="outline" onClick={() => setLocation("/tests")}>
                  Save as Draft
                </Button>
                <Button onClick={handlePublish} disabled={isSubmitting}>
                  {isSubmitting ? "Publishing..." : "Publish Test"}
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-4">
                <button
                  onClick={() => currentStep > step.id && setCurrentStep(step.id)}
                  className={`flex items-center gap-3 ${
                    currentStep > step.id ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      currentStep >= step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckIcon className="w-4 h-4" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium hidden sm:block ${
                      currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.name}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 h-0.5 ${
                      currentStep > step.id ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <h2 className="text-2xl font-bold">Basic Information</h2>
              <p className="text-muted-foreground mt-1">
                Set up the core details of your assessment
              </p>
            </div>

            <Card className="border-0 shadow-md shadow-black/5">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Test Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Frontend Developer Assessment"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what this test evaluates..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="rounded-xl min-h-24"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="timeLimit">Time Limit (minutes) *</Label>
                    <Input
                      id="timeLimit"
                      type="number"
                      min="5"
                      max="180"
                      value={timeLimit}
                      onChange={(e) => setTimeLimit(e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passingScore">Passing Score (%) *</Label>
                    <Input
                      id="passingScore"
                      type="number"
                      min="0"
                      max="100"
                      value={passingScore}
                      onChange={(e) => setPassingScore(e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button
                onClick={() => setCurrentStep(2)}
                disabled={!canProceed()}
                className="gap-2"
              >
                Continue to Questions
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Questions */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <h2 className="text-2xl font-bold">Add Questions</h2>
              <p className="text-muted-foreground mt-1">
                Build your assessment with different question types
              </p>
            </div>

            {/* Question Editor Modal */}
            {editingQuestion && (
              <Card className="border-2 border-primary shadow-md shadow-black/5">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Badge variant="outline">
                      {editingQuestion.type === "multiple-choice"
                        ? "Multiple Choice"
                        : "Short Answer"}
                    </Badge>
                    {questions.find((q) => q.id === editingQuestion.id)
                      ? "Edit Question"
                      : "New Question"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Question *</Label>
                    <Textarea
                      placeholder="Enter your question..."
                      value={editingQuestion.question}
                      onChange={(e) =>
                        setEditingQuestion({
                          ...editingQuestion,
                          question: e.target.value,
                        })
                      }
                      className="rounded-xl"
                    />
                  </div>

                  {editingQuestion.type === "multiple-choice" && (
                    <div className="space-y-3">
                      <Label>Options (select the correct answer)</Label>
                      <RadioGroup
                        value={editingQuestion.correctAnswer?.toString()}
                        onValueChange={(v) =>
                          setEditingQuestion({
                            ...editingQuestion,
                            correctAnswer: parseInt(v),
                          })
                        }
                      >
                        {editingQuestion.options?.map((option, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <RadioGroupItem value={index.toString()} id={`opt-${index}`} />
                            <Input
                              placeholder={`Option ${index + 1}`}
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...(editingQuestion.options || [])];
                                newOptions[index] = e.target.value;
                                setEditingQuestion({
                                  ...editingQuestion,
                                  options: newOptions,
                                });
                              }}
                              className="flex-1 h-10 rounded-xl"
                            />
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setEditingQuestion(null)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={saveQuestion}
                      disabled={
                        !editingQuestion.question.trim() ||
                        (editingQuestion.type === "multiple-choice" &&
                          !editingQuestion.options?.every((o) => o.trim()))
                      }
                    >
                      Save Question
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Questions List */}
            {questions.length > 0 && !editingQuestion && (
              <div className="space-y-3">
                {questions.map((question, index) => (
                  <Card
                    key={question.id}
                    className="border-0 shadow-md shadow-black/5"
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="cursor-grab hover:bg-muted p-1 rounded">
                          <GripIcon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-muted-foreground">
                              Q{index + 1}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {question.type === "multiple-choice"
                                ? "Multiple Choice"
                                : "Short Answer"}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium line-clamp-2">
                            {question.question || "Untitled question"}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setEditingQuestion(question)}
                          >
                            <EditIcon className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => deleteQuestion(question.id)}
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Add Question Buttons */}
            {!editingQuestion && (
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => addQuestion("multiple-choice")}>
                  <PlusIcon className="w-4 h-4 mr-2" />
                  Multiple Choice
                </Button>
                <Button variant="outline" onClick={() => addQuestion("short-text")}>
                  <PlusIcon className="w-4 h-4 mr-2" />
                  Short Answer
                </Button>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setCurrentStep(1)}>
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setCurrentStep(3)}
                disabled={!canProceed()}
                className="gap-2"
              >
                Review Test
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <h2 className="text-2xl font-bold">Review & Publish</h2>
              <p className="text-muted-foreground mt-1">
                Review your test before publishing
              </p>
            </div>

            {/* Summary */}
            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader>
                <CardTitle className="text-lg">Test Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Title</p>
                    <p className="font-medium">{title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">{description || "—"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Time Limit</p>
                    <p className="font-medium">{timeLimit} minutes</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Passing Score</p>
                    <p className="font-medium">{passingScore}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Questions</p>
                    <p className="font-medium">{questions.length} questions</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Questions Preview */}
            <Card className="border-0 shadow-md shadow-black/5">
              <CardHeader>
                <CardTitle className="text-lg">Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {questions.map((question, index) => (
                    <div key={question.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          Q{index + 1}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {question.type === "multiple-choice"
                            ? "Multiple Choice"
                            : "Short Answer"}
                        </Badge>
                      </div>
                      <p className="font-medium">{question.question}</p>
                      {question.type === "multiple-choice" && question.options && (
                        <ul className="mt-2 space-y-1">
                          {question.options.map((opt, i) => (
                            <li
                              key={i}
                              className={`text-sm pl-4 ${
                                i === question.correctAnswer
                                  ? "text-emerald-600 font-medium"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {i === question.correctAnswer ? "✓ " : "• "}
                              {opt}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setCurrentStep(2)}>
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back to Questions
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setLocation("/tests")}>
                  Save as Draft
                </Button>
                <Button onClick={handlePublish} disabled={isSubmitting}>
                  {isSubmitting ? "Publishing..." : "Publish Test"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Icons
function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function GripIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="6" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="18" r="1.5" />
      <circle cx="15" cy="18" r="1.5" />
    </svg>
  );
}

function EditIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}
