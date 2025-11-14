import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type Merchant } from "@shared/schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Building2, TrendingUp, AlertTriangle } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRisk, setFilterRisk] = useState<"all" | "low" | "medium" | "high">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "approved" | "rejected">("all");

  const { data: merchants, isLoading } = useQuery<Merchant[]>({
    queryKey: ["/api/merchants"],
  });

  const filteredMerchants = merchants?.filter((merchant) => {
    const matchesSearch = merchant.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      merchant.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = filterRisk === "all" || merchant.riskLevel === filterRisk;
    const matchesStatus = filterStatus === "all" || merchant.status === filterStatus;
    return matchesSearch && matchesRisk && matchesStatus;
  }) || [];

  const getRiskBadgeVariant = (level: string) => {
    switch (level) {
      case "low": return "default";
      case "medium": return "secondary";
      case "high": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "approved": return "default";
      case "pending": return "secondary";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  const stats = {
    total: merchants?.length || 0,
    pending: merchants?.filter(m => m.status === "pending").length || 0,
    highRisk: merchants?.filter(m => m.riskLevel === "high").length || 0,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-8 w-8 text-primary" data-testid="icon-logo" />
              <h1 className="text-2xl font-semibold text-foreground" data-testid="text-page-title">Merchant Applications</h1>
            </div>
            <Link href="/onboard">
              <Button data-testid="button-add-merchant">
                <Plus className="h-4 w-4 mr-2" />
                Add New Merchant
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold" data-testid="stat-total">{stats.total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold" data-testid="stat-pending">{stats.pending}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">High Risk</p>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-destructive" data-testid="stat-high-risk">{stats.highRisk}</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search merchants by name or industry..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex gap-2">
              <Button
                variant={filterRisk === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRisk("all")}
                data-testid="filter-risk-all"
              >
                All Risk
              </Button>
              <Button
                variant={filterRisk === "low" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRisk("low")}
                data-testid="filter-risk-low"
              >
                Low
              </Button>
              <Button
                variant={filterRisk === "medium" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRisk("medium")}
                data-testid="filter-risk-medium"
              >
                Medium
              </Button>
              <Button
                variant={filterRisk === "high" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRisk("high")}
                data-testid="filter-risk-high"
              >
                High
              </Button>
            </div>

            <div className="h-4 w-px bg-border" />

            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
                data-testid="filter-status-all"
              >
                All Status
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("pending")}
                data-testid="filter-status-pending"
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === "approved" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("approved")}
                data-testid="filter-status-approved"
              >
                Approved
              </Button>
              <Button
                variant={filterStatus === "rejected" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("rejected")}
                data-testid="filter-status-rejected"
              >
                Rejected
              </Button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-9 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredMerchants.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2" data-testid="text-empty-state">No merchants found</h3>
              <p className="text-sm text-muted-foreground mb-6">
                {searchQuery || filterRisk !== "all" || filterStatus !== "all"
                  ? "Try adjusting your filters or search query"
                  : "Get started by adding your first merchant application"}
              </p>
              {!searchQuery && filterRisk === "all" && filterStatus === "all" && (
                <Link href="/onboard">
                  <Button data-testid="button-add-first-merchant">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Merchant
                  </Button>
                </Link>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMerchants.map((merchant) => (
              <Card key={merchant.id} className="hover-elevate" data-testid={`card-merchant-${merchant.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold truncate" data-testid={`text-merchant-name-${merchant.id}`}>
                        {merchant.businessName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(merchant.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={getStatusBadgeVariant(merchant.status)} data-testid={`badge-status-${merchant.id}`}>
                      {merchant.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Industry</p>
                      <p className="font-medium truncate" data-testid={`text-industry-${merchant.id}`}>{merchant.industry}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Location</p>
                      <p className="font-medium" data-testid={`text-country-${merchant.id}`}>{merchant.country}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Revenue</p>
                      <p className="font-medium" data-testid={`text-revenue-${merchant.id}`}>
                        ${Number(merchant.annualRevenue).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Risk Score</p>
                      <div className="flex items-center gap-2">
                        <p className="text-xl font-bold" data-testid={`text-risk-score-${merchant.id}`}>
                          {merchant.riskScore}
                        </p>
                        <Badge variant={getRiskBadgeVariant(merchant.riskLevel)} data-testid={`badge-risk-${merchant.id}`}>
                          {merchant.riskLevel}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Link href={`/merchant/${merchant.id}`}>
                    <Button variant="outline" className="w-full" data-testid={`button-view-details-${merchant.id}`}>
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
