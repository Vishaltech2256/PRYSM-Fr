"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { RiskDrilldown } from "./RiskDrilldown";
import { cn } from "@/lib/utils";

const MOCK_RISKS = [
  { id: "RSK-001", issue: "Invalid GSTIN Format", entity: "Acme Corp", domain: "Tax", severity: "Critical", date: "Oct 24, 2026", status: "Open" },
  { id: "RSK-002", issue: "Missing Vendor Contract", entity: "TechFlow Inc", domain: "Vendor", severity: "High", date: "Oct 23, 2026", status: "Open" },
  { id: "RSK-003", issue: "Duplicate Invoice Detected", entity: "Global Supplies", domain: "Finance", severity: "Critical", date: "Oct 22, 2026", status: "Investigating" },
  { id: "RSK-004", issue: "Unusual Overtime Hours", entity: "John Doe", domain: "Payroll", severity: "Medium", date: "Oct 20, 2026", status: "Open" },
  { id: "RSK-005", issue: "Expired Insurance Certificate", entity: "SecureBuild Ltd", domain: "Compliance", severity: "High", date: "Oct 19, 2026", status: "Resolved" },
];

type Risk = (typeof MOCK_RISKS)[number];

export function RiskTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);

  const filteredRisks = MOCK_RISKS.filter(risk => 
    risk.issue.toLowerCase().includes(searchTerm.toLowerCase()) ||
    risk.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    risk.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter risks..."
              className="pl-9 bg-card"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="border rounded-md bg-card">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Risk ID</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Domain</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRisks.map((risk) => (
                <TableRow 
                  key={risk.id} 
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setSelectedRisk(risk)}
                >
                  <TableCell className="font-medium text-xs text-muted-foreground">{risk.id}</TableCell>
                  <TableCell className="font-medium">{risk.issue}</TableCell>
                  <TableCell>{risk.entity}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">{risk.domain}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={cn(
                      "font-medium",
                      risk.severity === "Critical" ? "bg-destructive/10 text-destructive hover:bg-destructive/20" :
                      risk.severity === "High" ? "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20" :
                      risk.severity === "Medium" ? "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20" :
                      "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
                    )}>
                      {risk.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{risk.date}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-xs font-medium px-2 py-1 rounded-full",
                      risk.status === "Open" ? "bg-muted text-foreground" :
                      risk.status === "Investigating" ? "bg-blue-500/10 text-blue-500" :
                      "bg-emerald-500/10 text-emerald-500"
                    )}>
                      {risk.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRisks.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                    No risks found matching your criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <RiskDrilldown 
        isOpen={!!selectedRisk} 
        onClose={() => setSelectedRisk(null)} 
        risk={selectedRisk} 
      />
    </>
  );
}
