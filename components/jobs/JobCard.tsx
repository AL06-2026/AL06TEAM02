import Link from "next/link";
import { Badge, BadgeList, SmartImage } from "@/components/ui";
import { cn } from "@/components/ui/utils";

export interface JobCardData {
  id: number;
  companyName: string;
  title: string;
  category: string;
  region: string;
  careerLevel: string;
  equipment: string[];
  editingTools?: string[];
  shootingCategories?: string[];
  payAmount: string;
  deadlineType: string;
  deadline?: string;
  isPremium: boolean;
  status: string;
  image: string;
}

interface JobCardProps {
  job: JobCardData;
  compact?: boolean;
  basePath?: string;
  className?: string;
}

export function formatJobDeadline(job: Pick<JobCardData, "deadlineType" | "deadline">) {
  if (job.deadlineType !== "마감일") return job.deadlineType;
  if (!job.deadline) return "마감일 미정";
  const date = new Date(job.deadline);
  return `~${date.getMonth() + 1}/${date.getDate()}`;
}

export function JobCard({ job, compact = false, basePath = "/jobs", className }: JobCardProps) {
  const closed = job.status === "마감";

  return (
    <Link
      href={`${basePath}/${job.id}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-card",
        "transition-[box-shadow,transform,border-color] duration-300 ease-out",
        "hover:-translate-y-0.5 hover:border-line-strong hover:shadow-hover",
        closed && "opacity-60 grayscale",
        className,
      )}
    >
      <div className="relative aspect-video shrink-0 overflow-hidden bg-page">
        <SmartImage
          src={job.image}
          fallback="default"
          alt={`${job.companyName} ${job.title}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className={cn("object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]", closed && "opacity-40")}
        />
        <div className="absolute left-2.5 top-2.5 flex gap-1">
          {job.isPremium ? <Badge label="프리미엄" /> : null}
          {closed ? <Badge label="마감" /> : null}
        </div>
      </div>
      <div className={cn("flex flex-1 flex-col p-3.5", compact ? "gap-1.5" : "gap-2")}>
        <p className="truncate text-[12.5px] font-medium text-muted">{job.companyName}</p>
        <h3
          className={cn(
            "font-bold tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-primary",
            compact ? "line-clamp-3 text-sm" : "line-clamp-2 text-[15px] leading-snug",
          )}
        >
          {job.title}
        </h3>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge label={job.careerLevel} />
          <Badge label={formatJobDeadline(job)} tone={closed ? "danger" : undefined} />
        </div>
        {!compact ? <BadgeList labels={[job.category, ...job.equipment, ...(job.editingTools ?? []), ...(job.shootingCategories ?? [])]} max={3} /> : null}
        <p className="mt-auto truncate pt-1 text-sm font-bold tracking-[-0.015em] text-ink">{job.payAmount}</p>
      </div>
    </Link>
  );
}
