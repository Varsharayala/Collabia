import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, Trophy, Clock, ArrowRight } from "lucide-react";

const Dashboard = () => {
  const suggestedPeers = [
    {
      name: "Sarah Chen",
      skills: ["React", "UI Design"],
      level: "Advanced",
      mutualInterests: 3,
      avatar: "SC",
    },
    {
      name: "Alex Kumar",
      skills: ["Python", "Data Science"],
      level: "Intermediate",
      mutualInterests: 2,
      avatar: "AK",
    },
    {
      name: "Emily Davis",
      skills: ["JavaScript", "Node.js"],
      level: "Advanced",
      mutualInterests: 4,
      avatar: "ED",
    },
  ];

  const recentActivity = [
    { action: "Completed challenge: React Hooks Mastery", time: "2 hours ago", credits: 50 },
    { action: "Connected with Alex Kumar", time: "5 hours ago", credits: 25 },
    { action: "Earned badge: Code Master", time: "1 day ago", credits: 100 },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <Card className="gradient-hero p-8 border-none shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, Student!</h1>
              <p className="text-muted-foreground mb-4">
                You have 3 new peer matches and 2 pending challenges
              </p>
              <div className="flex gap-3 flex-wrap">
                <Badge className="bg-accent text-accent-foreground">
                  <Trophy className="mr-1 h-3 w-3" />
                  Level 12
                </Badge>
                <Badge variant="secondary">1,250 Credits</Badge>
                <Badge variant="outline">8 Badges Earned</Badge>
              </div>
            </div>
            <div className="hidden sm:block">
              <Sparkles className="h-16 w-16 text-primary animate-bounce-subtle" />
            </div>
          </div>
        </Card>

        {/* Suggested Peers */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">AI-Suggested Peers</h2>
            <Button variant="link" className="text-primary">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {suggestedPeers.map((peer, index) => (
              <Card
                key={index}
                className="p-5 hover-lift shadow-card animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="gradient-primary">{peer.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold">{peer.name}</h3>
                    <p className="text-sm text-muted-foreground">{peer.level}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {peer.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {peer.mutualInterests} mutual interests
                  </p>
                  <Button className="w-full gradient-primary border-0" size="sm">
                    Connect
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <Card className="divide-y shadow-card">
            {recentActivity.map((activity, index) => (
              <div key={index} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <Badge className="bg-accent text-accent-foreground">
                  +{activity.credits} credits
                </Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
