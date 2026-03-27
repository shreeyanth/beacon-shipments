import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { generateShipments, type Shipment, type ShipmentStatus, statusConfig } from "@/data/shipments";
import AmbientBackground from "@/components/AmbientBackground";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import ShipmentCard from "@/components/ShipmentCard";
import ShipmentTable from "@/components/ShipmentTable";
import ShipmentModal from "@/components/ShipmentModal";
import Pagination from "@/components/Pagination";
import StatusBadge from "@/components/StatusBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, LayoutGrid, List, Package } from "lucide-react";

const PER_PAGE = 12;
const allShipments = generateShipments(48);
const allStatuses: ShipmentStatus[] = ["pending", "in-transit", "out-for-delivery", "delivered", "failed"];

const Index = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "all">("all");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Shipment | null>(null);

  // ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.getElementById("search-input")?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const filtered = useMemo(() => {
    let result = allShipments;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        s => s.id.toLowerCase().includes(q) ||
          s.sender.toLowerCase().includes(q) ||
          s.recipient.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      result = result.filter(s => s.status === statusFilter);
    }
    return result;
  }, [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const handlePageChange = useCallback((p: number) => setPage(p), []);

  useEffect(() => { setPage(1); }, [search, statusFilter]);

  return (
    <div className="min-h-screen relative">
      <AmbientBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 fade-up">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Package className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">
              CourierFlow
            </h1>
            <p className="text-sm text-muted-foreground">Shipment tracking & analytics</p>
          </div>
          <Link to="/login" className="ml-auto px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
            Staff Login
          </Link>
        </div>

        {/* Analytics */}
        <AnalyticsPanel shipments={allShipments} />

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5 fade-up" style={{ animationDelay: "200ms" }}>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="search-input"
              placeholder="Search by ID, sender, recipient… (⌘K)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-card border-border"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setStatusFilter("all")}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                statusFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              All
            </button>
            {allStatuses.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`transition-opacity ${statusFilter === s ? "opacity-100" : "opacity-60 hover:opacity-100"}`}
              >
                <StatusBadge status={s} size="sm" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 ml-auto">
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setView("grid")}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              variant={view === "table" ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setView("table")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-muted-foreground mb-4">
          {filtered.length} shipment{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* Content */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
            <p className="text-muted-foreground">No shipments match your search</p>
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

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination current={currentPage} total={totalPages} onChange={handlePageChange} />
        )}
      </div>

      {/* Detail Modal */}
      <ShipmentModal
        shipment={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
};

export default Index;
