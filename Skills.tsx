import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Users, Edit, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Skills = () => {
  const [skills, setSkills] = useState([
    {
      id: 1,
      name: "React Development",
      category: "Frontend",
      level: "Advanced",
      peers: 12,
      description: "Building modern web applications with React",
    },
    {
      id: 2,
      name: "UI/UX Design",
      category: "Design",
      level: "Intermediate",
      peers: 8,
      description: "Creating user-centered designs",
    },
    {
      id: 3,
      name: "Python Programming",
      category: "Backend",
      level: "Advanced",
      peers: 15,
      description: "Python development and data science",
    },
  ]);

  const availablePeers = [
    { name: "Looking for React help", count: 5 },
    { name: "Want to learn UI/UX", count: 3 },
    { name: "Python study group", count: 7 },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Skills</h1>
            <p className="text-muted-foreground">Manage and share your expertise</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gradient-primary border-0">
                <Plus className="mr-2 h-4 w-4" />
                Add Skill
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Skill</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Skill Name</Label>
                  <Input placeholder="e.g., React Development" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="e.g., Frontend, Backend, Design" />
                </div>
                <div className="space-y-2">
                  <Label>Level</Label>
                  <Input placeholder="e.g., Beginner, Intermediate, Advanced" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input placeholder="Brief description of your skill" />
                </div>
                <Button className="w-full gradient-primary border-0">Add Skill</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Skills List */}
        <div className="grid md:grid-cols-2 gap-4">
          {skills.map((skill, index) => (
            <Card
              key={skill.id}
              className="p-5 hover-lift shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{skill.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary">{skill.category}</Badge>
                    <Badge className="bg-accent text-accent-foreground">{skill.level}</Badge>
                    <Badge variant="outline">
                      <Users className="mr-1 h-3 w-3" />
                      {skill.peers} peers
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Available Peers */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Available for Collaboration</h2>
          <Card className="divide-y shadow-card">
            {availablePeers.map((peer, index) => (
              <div
                key={index}
                className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{peer.name}</p>
                    <p className="text-sm text-muted-foreground">{peer.count} students interested</p>
                  </div>
                </div>
                <Button variant="outline">View Details</Button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Skills;
