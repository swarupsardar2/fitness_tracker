import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Users, Dumbbell, CreditCard, LayoutDashboard, 
  UserCircle, Settings, LogOut, Search, Plus, 
  Trash2, Edit, CheckCircle, XCircle, ChevronRight,
  TrendingUp, BarChart3, ShieldCheck, MapPin, Star
} from "lucide-react";
import { mockAdminUsers, mockPlans, AdminUser, MembershipPlan } from "@/data/mockAdminData";
import { mockGyms, Gym } from "@/data/mockGyms";
import { mockTrainers, Trainer } from "@/data/mockTrainers";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import logo from "@/assets/logo.png";
import { apiRequest } from "@/lib/api";

type AdminSection = "overview" | "users" | "plans" | "gyms" | "trainers" | "settings";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [gyms, setGyms] = useState<Gym[]>(mockGyms);
  const [trainers, setTrainers] = useState<Trainer[]>(mockTrainers);
  const [users, setUsers] = useState<AdminUser[]>(mockAdminUsers);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin");
      return;
    }
    fetchUsers();
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const data = await apiRequest('/admin/users', 'GET');
      // Map backend user to AdminUser structure if needed
      const mappedUsers = data.map((u: any) => ({
        id: u._id,
        name: u.fullName,
        email: u.email,
        plan: u.plan || 'Free',
        credits: u.credits || 0,
        status: 'Active', // Default status
      }));
      setUsers(mappedUsers);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch users from backend",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin");
  };

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Users", value: users.length, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Total Gyms", value: gyms.length, icon: Dumbbell, color: "text-primary", bg: "bg-primary/10" },
          { label: "Active Trainers", value: trainers.length, icon: UserCircle, color: "text-green-500", bg: "bg-green-500/10" },
          { label: "Revenue (Mtd)", value: "₹45,850", icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <BarChart3 className="h-4 w-4 text-muted-foreground opacity-30" />
            </div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-3xl font-bold text-foreground mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card border border-border/50 rounded-2xl p-6">
          <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Recent Users
          </h3>
          <div className="space-y-4">
            {users.slice(0, 4).map((user, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-background border border-border/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  user.plan === "Elite" ? "bg-purple-500/10 text-purple-500" : 
                  user.plan === "Pro" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                }`}>
                  {user.plan}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-6">
          <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            System Status
          </h3>
          <div className="space-y-4">
            {[
              { label: "User Database", status: "Operational", color: "text-green-500" },
              { label: "Payment Gateway", status: "Operational", color: "text-green-500" },
              { label: "AI Service", status: "High Load", color: "text-yellow-500" },
              { label: "Storage Engine", status: "Operational", color: "text-green-500" },
            ].map((sys, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-background border border-border/30 rounded-xl">
                <p className="font-semibold text-foreground">{sys.label}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${sys.color === "text-green-500" ? "bg-green-500" : "bg-yellow-500"} animate-pulse`} />
                  <span className={`text-xs font-bold uppercase tracking-wider ${sys.color}`}>{sys.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-card border border-border/50 rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-border/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="font-display text-xl font-bold">Manage Users</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="bg-background border border-border/50 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-64"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted/50">
              <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">User</th>
              <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Plan</th>
              <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Credits</th>
              <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.plan === "Elite" ? "bg-purple-500/10 text-purple-500" : 
                    user.plan === "Pro" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}>
                    {user.plan}
                  </span>
                </td>
                <td className="p-4 font-mono font-bold text-primary">{user.credits}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {user.status === "Active" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                    <span className={`text-xs font-bold ${user.status === "Active" ? "text-green-500" : "text-destructive"}`}>
                      {user.status}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-primary">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPlans = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Membership Plans</h3>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <Plus className="h-4 w-4" />
          Create New Plan
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockPlans.map((plan) => (
          <div key={plan.id} className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm hover:border-primary/50 transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
            <h4 className="text-2xl font-bold text-foreground mb-1">{plan.name}</h4>
            <p className="text-3xl font-bold text-primary mb-4">₹{plan.price}<span className="text-sm text-muted-foreground font-normal"> / {plan.duration}</span></p>
            <div className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  {feature}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="flex-1 border border-border hover:bg-secondary py-2 rounded-lg font-bold text-sm transition-all">Edit</button>
              <button className="p-2 border border-destructive/30 text-destructive hover:bg-destructive/10 rounded-lg transition-all"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGyms = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Gym Inventory</h3>
        <button 
          onClick={() => {
            toast({
              title: "Coming Soon",
              description: "The full Gym Editor is currently being deployed.",
            });
          }}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus className="h-4 w-4" />
          Add New Gym
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gyms.map((gym) => (
          <div key={gym.id} className="bg-card border border-border/50 rounded-2xl overflow-hidden group shadow-sm">
            <div className="h-32 bg-muted relative">
              <img src={gym.image} alt={gym.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-2 right-2 flex gap-2">
                <button className="p-1.5 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 text-white hover:bg-primary transition-colors"><Edit className="h-4 w-4" /></button>
                <button className="p-1.5 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 text-white hover:bg-destructive transition-colors"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-foreground mb-1">{gym.name}</h4>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                <MapPin className="h-3 w-3" />
                {gym.address}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary">₹{gym.monthlyFee}</span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground font-bold">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                  {gym.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrainers = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Certified Trainers</h3>
        <button 
          onClick={() => {
            toast({
              title: "Coming Soon",
              description: "The full Trainer Editor is currently being deployed.",
            });
          }}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus className="h-4 w-4" />
          Onboard Trainer
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm hover:border-primary/50 transition-all text-center group">
             <div className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-primary/20 p-1 group-hover:border-primary transition-colors">
               <img src={trainer.image} alt={trainer.name} className="w-full h-full rounded-full object-cover" />
             </div>
             <h4 className="font-bold text-foreground leading-tight">{trainer.name}</h4>
             <p className="text-xs text-primary font-bold mt-1 uppercase tracking-tighter">{trainer.specialization}</p>
             <div className="flex items-center justify-center gap-1 mt-3">
                <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold text-foreground">{trainer.rating}</span>
             </div>
             <div className="mt-4 pt-4 border-t border-border/50 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex-1 bg-secondary text-foreground text-xs font-bold py-2 rounded-lg hover:bg-secondary/80">Edit</button>
                <button className="bg-destructive/10 text-destructive p-2 rounded-lg hover:bg-destructive/20 transition-colors"><Trash2 className="h-3 w-3" /></button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "overview": return renderOverview();
      case "users": return renderUsers();
      case "plans": return renderPlans();
      case "gyms": return renderGyms();
      case "trainers": return renderTrainers();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`bg-card border-r border-border/50 h-screen transition-all duration-300 flex flex-col z-50 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="p-6 border-b border-border/50 flex items-center gap-3">
          <div className="w-20 h-20 rounded-xl overflow-hidden flex items-center justify-center">
            <img src={logo} alt="IronForge Logo" className="w-full h-full object-contain" />
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="font-display font-bold text-foreground leading-none">IronForge</h1>
              <p className="text-[10px] text-primary font-bold uppercase tracking-[0.2em] mt-1">Admin Panel</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: "overview", label: "Dashboard", icon: LayoutDashboard },
            { id: "users", label: "Users & Plans", icon: Users },
            { id: "gyms", label: "Gym Inventory", icon: Dumbbell },
            { id: "trainers", label: "Trainers", icon: UserCircle },
            { id: "plans", label: "Memberships", icon: CreditCard },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as AdminSection)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                activeSection === item.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {sidebarOpen && <span className="font-bold text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border/50 space-y-2">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <Settings className="h-5 w-5" />
            {sidebarOpen && <span className="font-bold text-sm">Settings</span>}
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all"
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span className="font-bold text-sm">Logout Admin</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-card border-b border-border/50 px-8 flex items-center justify-between sticky top-0 z-40">
           <div className="flex items-center gap-4">
              <h2 className="font-display text-xl font-bold capitalize text-foreground">
                {activeSection.replace("-", " ")}
              </h2>
           </div>
           <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-primary uppercase tracking-wider">Super Admin</p>
                <p className="text-sm font-bold text-foreground leading-none mt-1">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-muted border border-border/50 flex items-center justify-center">
                 <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
