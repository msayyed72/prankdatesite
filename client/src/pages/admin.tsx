import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Users, Calendar, MapPin, User, Heart } from "lucide-react";
import type { QuizSubmission } from "@shared/schema";

export default function AdminPage() {
  const [selectedSubmission, setSelectedSubmission] = useState<QuizSubmission | null>(null);

  const { data: submissions, isLoading, error } = useQuery({
    queryKey: ['/api/admin/submissions'],
    queryFn: async () => {
      const response = await fetch('/api/admin/submissions');
      if (!response.ok) {
        throw new Error('Failed to fetch submissions');
      }
      return response.json() as Promise<QuizSubmission[]>;
    },
  });

  const exportToCSV = () => {
    if (!submissions || submissions.length === 0) return;

    const headers = [
      'ID',
      'Submitted At',
      'Name',
      'Age',
      'Gender',
      'City',
      'State',
      'Relationship Status',
      'First Date',
      'Love Language',
      'Deal Breaker',
      'Romance Score',
      'Life Skills Score',
      'Adulting Score'
    ];

    const csvContent = [
      headers.join(','),
      ...submissions.map(submission => [
        submission.id,
        new Date(submission.submittedAt).toLocaleString(),
        `"${submission.quizResponse.full_name}"`,
        submission.quizResponse.age,
        submission.quizResponse.gender,
        `"${submission.quizResponse.city}"`,
        `"${submission.quizResponse.state}"`,
        submission.quizResponse.relationship_status,
        `"${submission.quizResponse.first_date}"`,
        `"${submission.quizResponse.love_language}"`,
        `"${submission.quizResponse.deal_breaker}"`,
        submission.roastResponse.scores.romance,
        submission.roastResponse.scores.lifeSkills,
        submission.roastResponse.scores.adulting
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `cupids-arrow-submissions-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading submissions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>Error loading submissions: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-2">
                Cupid's Arrow Admin Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage and export quiz submission data
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {submissions?.length || 0}
                </div>
                <div className="text-sm text-muted-foreground">Total Submissions</div>
              </div>
              
              {submissions && submissions.length > 0 && (
                <button
                  onClick={exportToCSV}
                  data-testid="button-export-csv"
                  className="flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export CSV
                </button>
              )}
            </div>
          </div>
        </div>

        {!submissions || submissions.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No submissions yet</h3>
            <p className="text-muted-foreground">Submissions will appear here as users complete the quiz.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Submissions List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Recent Submissions</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {submissions.map((submission) => (
                  <div
                    key={submission.id}
                    data-testid={`submission-${submission.id}`}
                    onClick={() => setSelectedSubmission(submission)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                      selectedSubmission?.id === submission.id
                        ? 'border-primary bg-accent'
                        : 'border-border bg-card'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-foreground">
                        {submission.quizResponse.full_name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(submission.submittedAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        Age {submission.quizResponse.age}
                      </div>
                      <div className="flex items-center">
                        <User className="mr-1 h-3 w-3" />
                        {submission.quizResponse.gender}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="mr-1 h-3 w-3" />
                        {submission.quizResponse.city}
                      </div>
                      <div className="flex items-center">
                        <Heart className="mr-1 h-3 w-3" />
                        {submission.quizResponse.relationship_status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submission Details */}
            <div className="sticky top-4">
              {selectedSubmission ? (
                <div className="bg-card border rounded-lg p-6">
                  <h2 className="text-xl font-semibold mb-4">Submission Details</h2>
                  
                  {/* Personal Information */}
                  <div className="mb-6">
                    <h3 className="font-medium text-foreground mb-3 flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div><strong>Name:</strong> {selectedSubmission.quizResponse.full_name}</div>
                      <div><strong>Age:</strong> {selectedSubmission.quizResponse.age}</div>
                      <div><strong>Gender:</strong> {selectedSubmission.quizResponse.gender}</div>
                      <div><strong>Location:</strong> {selectedSubmission.quizResponse.city}, {selectedSubmission.quizResponse.state}</div>
                      <div><strong>Relationship Status:</strong> {selectedSubmission.quizResponse.relationship_status}</div>
                      <div><strong>Submitted:</strong> {new Date(selectedSubmission.submittedAt).toLocaleString()}</div>
                    </div>
                  </div>

                  {/* Quiz Answers */}
                  <div className="mb-6">
                    <h3 className="font-medium text-foreground mb-3 flex items-center">
                      <Heart className="mr-2 h-4 w-4" />
                      Quiz Answers
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div><strong>First Date:</strong> {selectedSubmission.quizResponse.first_date}</div>
                      <div><strong>Love Language:</strong> {selectedSubmission.quizResponse.love_language}</div>
                      <div><strong>Deal Breaker:</strong> {selectedSubmission.quizResponse.deal_breaker}</div>
                    </div>
                  </div>

                  {/* Compatibility Scores */}
                  <div className="mb-6">
                    <h3 className="font-medium text-foreground mb-3">Compatibility Scores</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <div className="text-lg font-bold text-red-600">
                          {selectedSubmission.roastResponse.scores.romance}%
                        </div>
                        <div className="text-xs text-red-700">Romance</div>
                      </div>
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <div className="text-lg font-bold text-red-600">
                          {selectedSubmission.roastResponse.scores.lifeSkills}%
                        </div>
                        <div className="text-xs text-red-700">Life Skills</div>
                      </div>
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <div className="text-lg font-bold text-red-600">
                          {selectedSubmission.roastResponse.scores.adulting}%
                        </div>
                        <div className="text-xs text-red-700">Adulting</div>
                      </div>
                    </div>
                  </div>

                  {/* Generated Roasts */}
                  <div>
                    <h3 className="font-medium text-foreground mb-3">Generated Roasts</h3>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-red-50 rounded-lg">
                        <div className="font-medium text-red-700 mb-1">Name:</div>
                        <div className="text-red-800">{selectedSubmission.roastResponse.personalRoasts.name}</div>
                      </div>
                      
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <div className="font-medium text-orange-700 mb-1">Location:</div>
                        <div className="text-orange-800">{selectedSubmission.roastResponse.personalRoasts.location}</div>
                      </div>
                      
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="font-medium text-yellow-700 mb-1">Final Roast:</div>
                        <div className="text-yellow-800">{selectedSubmission.roastResponse.finalRoast}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-card border rounded-lg p-6 text-center text-muted-foreground">
                  <Users className="mx-auto h-8 w-8 mb-2" />
                  <p>Select a submission to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}