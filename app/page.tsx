import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JobCard } from "@/components/jobs";
import { ProfileCard } from "@/components/profiles";
import { Badge, Carousel, CountUp, Reveal } from "@/components/ui";
import { SectionHeader } from "@/components/layout";
import { jobs } from "@/data/jobs";
import { notices } from "@/data/notices";
import { posts } from "@/data/posts";
import { products } from "@/data/products";
import { profiles } from "@/data/profiles";
import { resolveImagePath } from "@/lib/images";
import { HomeCategories } from "./_components/HomeCategories";
import { HomeSearch } from "./_components/HomeSearch";

const boardLabels: Record<string, string> = {
  free: "자유게시판",
  feedback: "촬영 피드백",
  lab: "촬영랩",
  contest: "공모전",
};

function byRecent<T extends { createdAt?: string; updatedAt?: string }>(items: T[]) {
  return [...items].sort((left, right) => {
    const leftDate = left.createdAt ?? left.updatedAt ?? "";
    const rightDate = right.createdAt ?? right.updatedAt ?? "";
    return new Date(rightDate).getTime() - new Date(leftDate).getTime();
  });
}

function CommunityColumn({ board }: { board: string }) {
  const boardPosts = byRecent(posts.filter((post) => post.board === board && !post.isNotice)).slice(0, 5);

  return (
    <div className="rounded-md border border-line bg-surface p-5 transition-[box-shadow,border-color] duration-300 hover:border-line-strong hover:shadow-hover">
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="text-[15px] font-bold text-ink">{boardLabels[board]}</h3>
        <Link
          href={`/community/${board}`}
          className="rounded-full px-2 py-0.5 text-xs font-semibold text-muted transition-colors hover:bg-page hover:text-ink"
        >
          더보기
        </Link>
      </div>
      <ul className="space-y-2.5">
        {boardPosts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/community/${post.board}/${post.id}`}
              className="line-clamp-1 text-[13.5px] text-ink-soft transition-colors hover:text-primary"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeroStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div>
      <p className="text-[22px] font-bold tracking-[-0.02em] text-ink">
        <CountUp value={value} suffix={suffix} />
      </p>
      <p className="mt-0.5 text-[13px] text-muted">{label}</p>
    </div>
  );
}

export default function Home() {
  const premiumJobs = jobs.filter((job) => job.isPremium).slice(0, 8);
  const latestJobs = byRecent(jobs.filter((job) => !job.isPremium)).slice(0, 8);
  const recommendedProfiles = profiles.filter((profile) => profile.isRecommended).slice(0, 8);
  const latestNotices = byRecent(notices).slice(0, 4);
  const bestPosts = [...posts]
    .sort((left, right) => right.views + right.commentsCount * 20 - (left.views + left.commentsCount * 20))
    .slice(0, 3);

  return (
    <div className="space-y-12 lg:space-y-16">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-ink ring-1 ring-inset ring-accent/50">
            영상 제작 인력 매칭 플랫폼
          </span>
          <h1 className="mt-4 text-[34px] font-bold leading-[1.15] tracking-[-0.035em] text-ink lg:text-[46px]">
            촬영자와 편집자를
            <br />
            찾는 가장 빠른 방법
          </h1>
          <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-muted">
            검증된 모집 공고와 포트폴리오를 한 화면에서 비교하고, 바로 연락하세요.
          </p>

          <div className="mt-7 max-w-[560px]">
            <HomeSearch />
          </div>

          <div className="mt-8 flex gap-8 border-t border-line pt-6">
            <HeroStat value={jobs.length} suffix="건" label="진행 중 모집" />
            <HeroStat value={profiles.length} suffix="명" label="등록 프로필" />
            <HeroStat value={products.length} suffix="개" label="스토어 상품" />
          </div>
        </div>

        <Link
          href="/services"
          className="group relative hidden min-h-[340px] overflow-hidden rounded-lg bg-ink lg:block"
        >
          <Image
            src={resolveImagePath(
              "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              "banner",
            )}
            alt=""
            fill
            priority
            sizes="360px"
            className="object-cover opacity-65 transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" />
          <div className="relative flex h-full min-h-[340px] flex-col justify-end p-7 text-white">
            <Badge label="프리미엄" className="mb-3 w-fit" />
            <p className="text-[21px] font-bold leading-snug tracking-[-0.02em]">
              공고를 상단에 노출하고
              <br />
              지원자를 먼저 만나보세요
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/85">
              서비스 안내
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </span>
          </div>
        </Link>
      </section>

      <Reveal>
        <HomeCategories />
      </Reveal>

      <Reveal>
        <section>
          <SectionHeader title="프리미엄 촬영자 모집" href="/jobs" />
          <Carousel ariaLabel="프리미엄 촬영자 모집" itemClassName="w-[230px] shrink-0 lg:w-[268px]">
            {premiumJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </Carousel>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <SectionHeader title="추천 촬영자 프로필" href="/profiles" />
          <Carousel ariaLabel="추천 촬영자 프로필" itemClassName="w-[210px] shrink-0 lg:w-[248px]">
            {recommendedProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} compact />
            ))}
          </Carousel>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <SectionHeader title="새로 올라온 모집" href="/jobs" />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {latestJobs.slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} compact />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["free", "feedback", "lab"].map((board) => (
              <CommunityColumn key={board} board={board} />
            ))}
          </div>

          <div className="space-y-4">
            <div className="rounded-md border border-line bg-surface p-5">
              <div className="mb-3.5 flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-ink">공지사항</h3>
                <Link
                  href="/notice"
                  className="rounded-full px-2 py-0.5 text-xs font-semibold text-muted transition-colors hover:bg-page hover:text-ink"
                >
                  더보기
                </Link>
              </div>
              <ul className="space-y-2.5">
                {latestNotices.map((notice) => (
                  <li key={notice.id}>
                    <Link
                      href={`/notice/${notice.id}`}
                      className="line-clamp-1 text-[13.5px] text-ink-soft transition-colors hover:text-primary"
                    >
                      {notice.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border border-line bg-surface p-5">
              <p className="mb-3.5 text-[15px] font-bold text-ink">이번주 베스트</p>
              <div className="space-y-3">
                {bestPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/community/${post.board}/${post.id}`}
                    className="group flex items-center justify-between gap-3 text-[13.5px]"
                  >
                    <span className="line-clamp-1 text-ink-soft transition-colors group-hover:text-primary">
                      {post.title}
                    </span>
                    <ChevronRight
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
