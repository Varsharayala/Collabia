import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Clock, Zap, Target } from "lucide-react";

const Challenges = () => {
  const challenges = [
    {
      title: "React Hooks Mastery",
      description: "Complete 5 advanced React hooks exercises",
      difficulty: "Advanced",
      credits: 150,
      xp: 500,
      progress: 60,
      timeLeft: "3 days",
      participants: 24,
    },
    {
      title: "CSS Grid Layout Challenge",
      description: "Build 3 responsive layouts using CSS Grid",
      difficulty: "Intermediate",
      credits: 100,
      xp: 300,
      progress: 33,
      timeLeft: "5 days",
      participants: 18,
    },
    {
      title: "API Integration Sprint",
      description: "Integrate 3 different REST APIs in a project",
      difficulty: "Intermediate",
      credits: 120,
      xp: 400,
      progress: 0,
      timeLeft: "7 days",
      participants: 32,
    },
    {
      title: "TypeScript Type Challenges",
      description: "Solve 10 TypeScript type puzzles",
      difficulty: "Advanced",
      credits: 180,
      xp: 600,
      progress: 40,
      timeLeft: "4 days",
      participants: 15,
    },
    {
      title: "Algorithm Optimization",
      description: "Optimize 5 algorithm solutions for performance",
      difficulty: "Expert",
      credits: 200,
      xp: 800,
      progress: 20,
      timeLeft: "10 days",
      participants: 9,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Intermediate":
        return "bg-blue-500";
      case "Advanced":
        return "bg-purple-500";
      case "Expert":
        return "bg-red-500";
      default:
        return "bg-green-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Learning Challenges</h1>
            <p className="text-muted-foreground">Earn credits and XP by completing challenges</p>
          </div>
          <div className="flex gap-3">
            <Badge variant="outline" className="text-lg py-2 px-4">
              <Trophy className="mr-2 h-4 w-4" />
              1,250 Credits
            </Badge>
            <Badge variant="outline" className="text-lg py-2 px-4">
              <Zap className="mr-2 h-4 w-4" />
              3,450 XP
            </Badge>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {challenges.map((challenge, index) => (
            <Card
              key={index}
              className="p-5 hover-lift shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{challenge.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                  </div>
                  <Badge className={getDifficultyColor(challenge.difficulty)}>
                    {challenge.difficulty}
                  </Badge>
                </div>

                {challenge.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{challenge.progress}%</span>
                    </div>
                    <Progress value={challenge.progress} className="h-2" />
                  </div>
                )}

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {challenge.timeLeft}
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    {challenge.participants} participating
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex gap-3">
                    <Badge className="bg-accent text-accent-foreground">
                      +{challenge.credits} credits
                    </Badge>
                    <Badge variant="outline">+{challenge.xp} XP</Badge>
                  </div>
                  <Button
                    className="gradient-primary border-0"
                    size="sm"
                  >
                    {challenge.progress > 0 ? "Continue" : "Start"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Challenges;
