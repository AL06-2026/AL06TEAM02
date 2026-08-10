import Link from "next/link";
import { Badge, BadgeList, SmartImage } from "@/components/ui";
import { cn } from "@/components/ui/utils";

export interface ProfileCardData {
  id: number;
  maskedName: string;
  gender?: string;
  birthYear?: number;
  title: string;
  region: string;
  categories: string[];
  equipment: string[];
  editingTools?: string[];
  shootingCategories?: string[];
  desiredPay: string;
  careerYears: number;
  status: string;
  isRecommended: boolean;
  avatar: string;
  cover: string;
}

interface ProfileCardProps {
  profile: ProfileCardData;
  compact?: boolean;
  hrefBase?: string;
}

export function ProfileCard({ profile, compact = false, hrefBase = "/profiles" }: ProfileCardProps) {
  const age = profile.birthYear ? `${new Date().getFullYear() - profile.birthYear}세` : "팀";

  return (
    <Link
      href={`${hrefBase}/${profile.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-card transition-[box-shadow,transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-line-strong hover:shadow-hover"
    >
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-page">
        <SmartImage
          src={profile.cover}
          fallback="profile"
          alt={`${profile.maskedName} ${profile.title}`}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {profile.isRecommended ? <Badge label="추천" className="absolute left-2.5 top-2.5" /> : null}
      </div>
      <div className={cn("flex flex-1 flex-col p-3.5", compact ? "gap-1.5" : "gap-2")}>
        <div className="flex items-center gap-2">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-surface bg-page shadow-card">
            <SmartImage src={profile.avatar} fallback="profile" alt={profile.maskedName} fill sizes="36px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{profile.maskedName}</p>
            <p className="truncate text-xs text-muted">{profile.gender ? `${profile.gender} · ${age}` : age}</p>
          </div>
        </div>
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-primary max-md:text-sm">
          {profile.title}
        </h3>
        <p className="truncate text-sm text-muted">
          {profile.region} · {profile.careerYears}년
        </p>
        <BadgeList labels={[...profile.categories.slice(0, 2), ...profile.equipment.slice(0, compact ? 1 : 2), ...(profile.editingTools ?? []).slice(0, 1), ...(profile.shootingCategories ?? []).slice(0, 1)]} max={compact ? 3 : 4} />
        <p className="mt-auto truncate pt-1 text-[15px] font-bold tracking-[-0.015em] text-ink max-md:text-sm">{profile.desiredPay}</p>
      </div>
    </Link>
  );
}
