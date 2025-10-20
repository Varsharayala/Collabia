import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, MessageCircle } from "lucide-react";

const Peers = () => {
  const recommendedPeers = [
    {
      name: "Sarah Chen",
      avatar: "SC",
      skills: ["React", "TypeScript", "UI Design"],
      level: "Advanced",
      mutualInterests: 4,
      compatibility: 95,
      bio: "Frontend developer passionate about creating beautiful user experiences",
    },
    {
      name: "Alex Kumar",
      avatar: "AK",
      skills: ["Python", "Machine Learning", "Data Science"],
      level: "Intermediate",
      mutualInterests: 3,
      compatibility: 88,
      bio: "Data science enthusiast exploring AI and analytics",
    },
    {
      name: "Emily Davis",
      avatar: "ED",
      skills: ["Node.js", "GraphQL", "PostgreSQL"],
      level: "Advanced",
      mutualInterests: 5,
      compatibility: 92,
      bio: "Backend engineer building scalable systems",
    },
    {
      name: "Michael Torres",
      avatar: "MT",
      skills: ["Flutter", "Mobile Dev", "Firebase"],
      level: "Intermediate",
      mutualInterests: 2,
      compatibility: 85,
      bio: "Mobile developer creating cross-platform applications",
    },
    {
      name: "Lisa Wang",
      avatar: "LW",
      skills: ["Product Design", "Figma", "User Research"],
      level: "Advanced",
      mutualInterests: 3,
      compatibility: 90,
      bio: "Product designer focusing on user-centered solutions",
    },
    {
      name: "James Wilson",
      avatar: "JW",
      skills: ["DevOps", "Docker", "Kubernetes"],
      level: "Advanced",
      mutualInterests: 2,
      compatibility: 87,
      bio: "DevOps engineer automating infrastructure",
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">AI-Matched Peers</h1>
            <p className="text-muted-foreground">Connect with students who complement your skills</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedPeers.map((peer, index) => (
            <Card
              key={index}
              className="p-5 hover-lift shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-3 mb-4">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="gradient-primary text-lg">{peer.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{peer.name}</h3>
                  <Badge className="bg-accent text-accent-foreground mt-1">{peer.level}</Badge>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{peer.bio}</p>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {peer.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{peer.mutualInterests} mutual interests</span>
                  <Badge variant="outline" className="text-primary border-primary">
                    {peer.compatibility}% match
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button className="gradient-primary border-0" size="sm">
                    Connect
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="mr-1 h-3 w-3" />
                    Chat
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

export default Peers;
