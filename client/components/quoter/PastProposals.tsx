import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PastProposal {
  id: string;
  client: string;
  item: string;
  date: string;
  amount: number;
  status: "Won" | "Pending" | "Sent" | "Declined";
}

const pastProposals: PastProposal[] = [
  {
    id: "PRP-2041",
    client: "Aurelia Fine Jewelers",
    item: "3-Stone Diamond Bracelet",
    date: "Dec 12, 2026",
    amount: 7249,
    status: "Won",
  },
  {
    id: "PRP-2038",
    client: "Meridian Gems & Co.",
    item: "Round Diamond Stud Earrings",
    date: "Dec 10, 2026",
    amount: 1098,
    status: "Sent",
  },
  {
    id: "PRP-2033",
    client: "Harlow & Sons Jewelry",
    item: "14K Rose Gold Tennis Bracelet",
    date: "Dec 6, 2026",
    amount: 5999,
    status: "Pending",
  },
  {
    id: "PRP-2027",
    client: "Blue Nile Wholesale",
    item: "Etude 3-Stone Diamond Ring",
    date: "Nov 29, 2026",
    amount: 5299,
    status: "Won",
  },
  {
    id: "PRP-2019",
    client: "Solstice Diamonds LLC",
    item: "Lab Grown Halo Pendant",
    date: "Nov 21, 2026",
    amount: 2450,
    status: "Declined",
  },
  {
    id: "PRP-2014",
    client: "Ever & Ivy Bridal",
    item: "Three-Line Bead Bracelet",
    date: "Nov 15, 2026",
    amount: 4049,
    status: "Won",
  },
];

const statusStyles: Record<PastProposal["status"], string> = {
  Won: "border-gem-good/30 bg-gem-good/10 text-gem-good",
  Pending: "border-gem-warn/30 bg-gem-warn/10 text-gem-warn",
  Sent: "border-gem-info/30 bg-gem-info/10 text-gem-info",
  Declined: "border-gem-border bg-gem-divider text-gem-muted",
};

export function PastProposals() {
  return (
    <div className="gem-card p-3 sm:p-4 flex flex-col h-fit lg:sticky lg:top-6">
      <h3 className="mb-3 text-sm sm:text-base font-semibold text-gem-ink">
        Past Proposals
      </h3>
      <div className="flex flex-col gap-2.5 max-h-[520px] overflow-y-auto pr-1">
        {pastProposals.map((proposal) => (
          <button
            key={proposal.id}
            className="text-left rounded-md border border-gem-border p-2.5 hover:border-gem-accent/40 hover:bg-gem-bg transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-medium text-gem-subtle">
                #{proposal.id}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "text-[9px] sm:text-[10px] px-1.5 py-0",
                  statusStyles[proposal.status],
                )}
              >
                {proposal.status}
              </Badge>
            </div>
            <div className="mt-1 text-xs sm:text-sm font-semibold text-gem-ink line-clamp-1">
              {proposal.client}
            </div>
            <div className="text-[11px] sm:text-xs text-gem-muted line-clamp-1">
              {proposal.item}
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-[10px] sm:text-xs text-gem-subtle">
                {proposal.date}
              </span>
              <span className="gem-num text-xs sm:text-sm font-semibold text-gem-ink">
                ${proposal.amount.toLocaleString()}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
