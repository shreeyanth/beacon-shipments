import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useCallback, useEffect } from "react";
import { generateShipments, type Shipment, type ShipmentStatus } from "@/data/shipments";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import ShipmentCard from "@/components/ShipmentCard";
import ShipmentTable from "@/components/ShipmentTable";
import ShipmentModal from "@/components/ShipmentModal";
import Pagination from "@/components/Pagination";
import StatusBadge from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, LayoutGrid, List, Package, LogOut, BarChart3, Truck } from "lucide-react";

const PER_PAGE = 12;
const allShipments = generateShipments(48);
const allStatuses: ShipmentStatus[] = ["pending", "in-transit", "out-for-delivery", "delivered", "failed"];

// For driver, only show "assigned" shipments (first 8)
const driverShipments = allShipments.filter(s => s.status !== "delivered").slice(0, 8);

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "all">("all");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [activeTab, setActiveTab] = useState<"shipments" | "analytics">(
    user?.role === "manager" ? "analytics" : "shipments"
  );

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const baseShipments = user?.role === "driver" ? driverShipments : allShipments;

  const filtered = useMemo(() => {
    let result = baseShipments;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(s => s.id.toLowerCase().includes(q) || s.sender.toLowerCase().includes(q) || s.recipient.toLowerCase().includes(q));
    }
    if (statusFilter !== "all") result = result.filter(s => s.status === statusFilter);
    return result;
  }, [search, statusFilter, baseShipments]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const handlePageChange = useCallback((p: number) => setPage(p), []);
  useEffect(() => { setPage(1); }, [search, statusFilter]);

  if (!user) return null;

  const roleAccent = user.role === "admin" ? "purple" : user.role === "manager" ? "blue" : "emerald";
  const roleBg = user.role === "admin" ? "bg-purple-500/15" : user.role === "manager" ? "bg-blue-500/15" : "bg-emerald-500/15";
  const roleText = user.role === "admin" ? "text-purple-400" : user.role === "manager" ? "text-blue-400" : "text-emerald-400";

  return (
    <div className="min-h-screen bg-[hsl(220,20%,8%)]">
      {/* Top bar */}
      <header className="border-b border-[hsl(220,12%,16%)] bg-[hsl(220,18%,10%)]/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[hsl(220,15%,14%)] border border-[hsl(220,12%,20%)] flex items-center justify-center">
              <Package className="w-4 h-4 text-[hsl(30,12%,80%)]" />
            </div>
            <span className="font-display font-bold text-[hsl(30,10%,90%)]">CourierFlow</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${roleBg} ${roleText} font-medium capitalize`}>{user.role}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[hsl(220,8%,50%)]">{user.name}</span>
            <button onClick={() => { logout(); navigate("/login"); }} className="text-[hsl(220,8%,40%)] hover:text-red-400 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Dashboard title */}
        <div className="mb-6 fade-up">
          <h1 className="text-xl font-display font-bold text-[hsl(30,10%,92%)]">
            {user.role === "driver" ? "My Deliveries" : "Dashboard"}
          </h1>
          <p className="text-sm text-[hsl(220,8%,45%)]">
            {user.role === "admin" && "Full system overview — all shipments & analytics"}
            {user.role === "manager" && "Operations overview — analytics & reports"}
            {user.role === "driver" && `${driverShipments.length} deliveries assigned to you`}
          </p>
        </div>

        {/* Tabs for admin/manager */}
        {user.role !== "driver" && (
          <div className="flex gap-1 mb-6 bg-[hsl(220,14%,10%)] rounded-xl p-1 w-fit">
            <button
              onClick={() => setActiveTab("shipments")}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === "shipments" ? "bg-[hsl(220,15%,16%)] text-[hsl(30,10%,90%)] shadow-sm" : "text-[hsl(220,8%,45%)]"
              }`}
            >
              <Truck className="w-4 h-4" /> Shipments
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === "analytics" ? "bg-[hsl(220,15%,16%)] text-[hsl(30,10%,90%)] shadow-sm" : "text-[hsl(220,8%,45%)]"
              }`}
            >
              <BarChart3 className="w-4 h-4" /> Analytics
            </button>
          </div>
        )}

        {/* Analytics */}
        {(activeTab === "analytics" || user.role === "driver") && user.role !== "driver" && (
          <div className="mb-8">
            <AnalyticsPanel shipments={allShipments} />
          </div>
        )}

        {/* Shipments view */}
        {(activeTab === "shipments" || user.role === "driver") && (
          <>
            <div className="flex flex-col sm:flex-row gap-3 mb-5 fade-up" style={{ animationDelay: "100ms" }}>
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(220,8%,40%)]" />
                <input
                  placeholder="Search shipments…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[hsl(220,14%,10%)] border border-[hsl(220,12%,18%)] text-[hsl(30,10%,90%)] placeholder:text-[hsl(220,8%,35%)] text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(220,12%,28%)]"
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button onClick={() => setStatusFilter("all")} className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${statusFilter === "all" ? "bg-[hsl(220,15%,22%)] text-[hsl(30,10%,90%)]" : "text-[hsl(220,8%,45%)] hover:bg-[hsl(220,14%,14%)]"}`}>All</button>
                {allStatuses.map(s => (
                  <button key={s} onClick={() => setStatusFilter(s)} className={`transition-opacity ${statusFilter === s ? "opacity-100" : "opacity-50 hover:opacity-100"}`}>
                    <StatusBadge status={s} size="sm" />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 ml-auto">
                <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-colors ${view === "grid" ? "bg-[hsl(220,15%,18%)] text-[hsl(30,10%,90%)]" : "text-[hsl(220,8%,40%)]"}`}><LayoutGrid className="w-4 h-4" /></button>
                <button onClick={() => setView("table")} className={`p-2 rounded-lg transition-colors ${view === "table" ? "bg-[hsl(220,15%,18%)] text-[hsl(30,10%,90%)]" : "text-[hsl(220,8%,40%)]"}`}><List className="w-4 h-4" /></button>
              </div>
            </div>

            <p className="text-xs text-[hsl(220,8%,40%)] mb-4">{filtered.length} shipment{filtered.length !== 1 ? "s" : ""}</p>

            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <Package className="w-12 h-12 mx-auto text-[hsl(220,8%,25%)] mb-3" />
                <p className="text-[hsl(220,8%,45%)]">No shipments match your search</p>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginated.map((s, i) => (
                  <ShipmentCard key={s.id} shipment={s} index={i} onClick={() => setSelected(s)} />
                ))}
              </div>
            ) : (
              <ShipmentTable shipments={paginated} onSelect={setSelected} />
            )}

            {totalPages > 1 && <Pagination current={currentPage} total={totalPages} onChange={handlePageChange} />}
          </>
        )}
      </div>

      <ShipmentModal shipment={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default Dashboard;
