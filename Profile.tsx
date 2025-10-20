import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera, Award } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Student Name",
    email: "student@university.edu",
    university: "Tech University",
    bio: "Passionate learner exploring web development and design. Love collaborating with peers and sharing knowledge.",
    interests: "React, UI/UX Design, Python",
  });

  const badges = [
    { name: "Code Master", color: "bg-yellow-500" },
    { name: "Team Player", color: "bg-blue-500" },
    { name: "Quick Learner", color: "bg-green-500" },
    { name: "Challenge Champion", color: "bg-purple-500" },
    { name: "Mentor", color: "bg-red-500" },
    { name: "Early Adopter", color: "bg-pink-500" },
  ];

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <Card className="p-8 shadow-card">
          <div className="flex items-start gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="gradient-primary text-3xl">SN</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute bottom-0 right-0 rounded-full gradient-primary border-0"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-1">{profile.name}</h1>
                  <p className="text-muted-foreground">{profile.university}</p>
                </div>
                <Button
                  className="gradient-primary border-0"
                  onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                >
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </div>
              <div className="flex gap-3 flex-wrap">
                <Badge variant="outline" className="text-lg py-1 px-3">
                  1,250 Credits
                </Badge>
                <Badge variant="outline" className="text-lg py-1 px-3">
                  Level 12
                </Badge>
                <Badge variant="outline" className="text-lg py-1 px-3">
                  8 Skills
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Profile Details */}
        <Card className="p-6 shadow-card">
          <h2 className="text-2xl font-bold mb-4">Profile Information</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={profile.email} disabled />
            </div>
            <div className="space-y-2">
              <Label>University</Label>
              <Input
                value={profile.university}
                onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                disabled={!isEditing}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Interests (comma-separated)</Label>
              <Input
                value={profile.interests}
                onChange={(e) => setProfile({ ...profile, interests: e.target.value })}
                disabled={!isEditing}
              />
            </div>
          </div>
        </Card>

        {/* Badges */}
        <Card className="p-6 shadow-card">
          <h2 className="text-2xl font-bold mb-4">Earned Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className={`${badge.color} p-2 rounded-full badge-glow`}>
                  <Award className="h-5 w-5 text-white" />
                </div>
                <span className="font-medium">{badge.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Learning Portfolio */}
        <Card className="p-6 shadow-card">
          <h2 className="text-2xl font-bold mb-4">Learning Portfolio</h2>
          <div className="space-y-3 text-muted-foreground">
            <div className="flex justify-between py-2 border-b">
              <span>Challenges Completed</span>
              <span className="font-semibold text-foreground">24</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Peers Helped</span>
              <span className="font-semibold text-foreground">18</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Sessions Attended</span>
              <span className="font-semibold text-foreground">32</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Total Learning Hours</span>
              <span className="font-semibold text-foreground">156 hours</span>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
