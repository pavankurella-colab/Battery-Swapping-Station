import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  success: CheckCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
};

const Notifications = () => {
  const { user } = useAuth();
  const { notifications, markNotificationRead } = useData();
  if (!user) return null;

  const myNotifs = notifications.filter((n) => n.userId === user.id);
  const unread = myNotifs.filter((n) => !n.readStatus).length;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Notifications</h1>
          <p className="text-muted-foreground text-sm">{unread} unread</p>
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={() => myNotifs.forEach((n) => markNotificationRead(n.id))}>
            Mark all read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {myNotifs.length === 0 ? (
          <Card className="shadow-card">
            <CardContent className="py-12 text-center">
              <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No notifications</p>
            </CardContent>
          </Card>
        ) : (
          myNotifs.map((n) => {
            const Icon = iconMap[n.type];
            return (
              <Card
                key={n.id}
                className={cn("shadow-card transition-all cursor-pointer hover:shadow-elevated", !n.readStatus && "border-primary/20 bg-primary/5")}
                onClick={() => markNotificationRead(n.id)}
              >
                <CardContent className="py-4">
                  <div className="flex items-start gap-3">
                    <div className={cn("p-2 rounded-lg mt-0.5", `bg-${n.type}/10`)}>
                      <Icon className={cn("h-4 w-4", colorMap[n.type])} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm", !n.readStatus && "font-medium")}>{n.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(n.timestamp).toLocaleString()}</p>
                    </div>
                    {!n.readStatus && <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />}
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Notifications;
