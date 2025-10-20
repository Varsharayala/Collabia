import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Check, Users, Trophy, MessageCircle, Clock } from "lucide-react";

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: "peer",
      icon: Users,
      title: "New Peer Match",
      message: "Sarah Chen wants to connect with you based on mutual interests in React",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      type: "challenge",
      icon: Trophy,
      title: "Challenge Completed",
      message: "Congratulations! You earned 150 credits for completing React Hooks Mastery",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: 3,
      type: "message",
      icon: MessageCircle,
      title: "New Message",
      message: "Alex Kumar sent you a message about the Python study group",
      time: "3 hours ago",
      unread: false,
    },
    {
      id: 4,
      type: "peer",
      icon: Users,
      title: "Connection Request",
      message: "Emily Davis wants to collaborate on a UI/UX project",
      time: "1 day ago",
      unread: false,
    },
    {
      id: 5,
      type: "challenge",
      icon: Trophy,
      title: "New Challenge Available",
      message: "CSS Grid Layout Challenge is now available. Start now to earn 100 credits!",
      time: "1 day ago",
      unread: false,
    },
    {
      id: 6,
      type: "badge",
      icon: Trophy,
      title: "Badge Earned",
      message: "You've earned the 'Code Master' badge for your achievements!",
      time: "2 days ago",
      unread: false,
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case "peer":
        return "text-primary";
      case "challenge":
        return "text-secondary";
      case "message":
        return "text-accent";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold">Notifications</h1>
              <p className="text-muted-foreground">Stay updated with your activities</p>
            </div>
          </div>
          <Button variant="outline">
            <Check className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
        </div>

        <div className="space-y-3">
          {notifications.map((notification, index) => (
            <Card
              key={notification.id}
              className={`p-5 hover-lift shadow-card animate-fade-in ${
                notification.unread ? "border-primary/50" : ""
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`${getIconColor(notification.type)} gradient-primary p-2 rounded-lg`}>
                  <notification.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold">{notification.title}</h3>
                    {notification.unread && (
                      <Badge className="gradient-primary border-0 shrink-0">New</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {notification.time}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
