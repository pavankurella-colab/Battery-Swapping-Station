import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, MapPin, Shield } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");

  if (!user) return null;

  const roleLabel = user.role === "customer" ? "EV Customer" : user.role === "station_owner" ? "Station Owner" : "Super Admin";

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile updated! (demo mode — enable Cloud to persist)");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Profile & Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account</p>
      </div>

      {/* Avatar + role */}
      <Card className="shadow-card">
        <CardContent className="pt-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-xl shrink-0">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                <Shield className="h-3 w-3" /> {roleLabel}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit form */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Personal Information</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" className="pl-10" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" className="pl-10" value={user.email} disabled />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" className="pl-10" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>
              {user.stationId && (
                <div className="space-y-2">
                  <Label htmlFor="station">Station</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="station" className="pl-10" value={user.stationId} disabled />
                  </div>
                </div>
              )}
            </div>
            <Separator />
            <Button type="submit" className="gradient-primary text-primary-foreground hover:opacity-90">
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Security</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Change Password</Label>
            <div className="flex gap-2">
              <Input type="password" placeholder="New password" className="flex-1" />
              <Button variant="outline" onClick={() => toast.info("Password change coming with Cloud")}>Update</Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Last login: {new Date().toLocaleString()}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
