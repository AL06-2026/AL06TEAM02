"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button, useToast } from "@/components/ui";
import { readStorageString, storageKeys, writeStorageString } from "@/lib/storage";

// 헤더 주 메뉴를 6개로 줄이면서 빠진 서비스 링크들의 진입점을 푸터가 담당합니다.
const footerGroups = [
  {
    title: "서비스",
    links: [
      { label: "공지사항", href: "/notice" },
      { label: "서비스안내", href: "/services" },
      { label: "광고배너 안내", href: "/ads" },
      { label: "스토어 등록", href: "/store/new" },
    ],
  },
  {
    title: "탐색",
    links: [
      { label: "촬영자 모집", href: "/jobs" },
      { label: "편집자 모집", href: "/editor-jobs" },
      { label: "촬영자 프로필", href: "/profiles" },
      { label: "편집자 프로필", href: "/editor-profiles" },
    ],
  },
  {
    title: "이용안내",
    links: [
      { label: "회사소개", href: "/about" },
      { label: "고객센터", href: "/support" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "회원약관", href: "/terms" },
    ],
  },
];

export function Footer() {
  const { showToast } = useToast();

  useEffect(() => {
    const mode = readStorageString(storageKeys.viewMode);
    if (mode === "desktop") {
      document.documentElement.dataset.viewMode = "desktop";
    }
  }, []);

  function showPcVersion() {
    writeStorageString(storageKeys.viewMode, "desktop");
    document.documentElement.dataset.viewMode = "desktop";
    showToast("PC버전 보기 모드가 적용되었습니다.");
  }

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1180px] px-4 py-10 md:py-12">
        <div className="mb-5 flex justify-center md:hidden">
          <Button variant="secondary" size="lg" onClick={showPcVersion}>
            PC버전 보기
          </Button>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="text-[13px] font-bold text-ink">{group.title}</p>
              <ul className="mt-3 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13.5px] text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 space-y-1 border-t border-line pt-6 text-xs leading-5 text-muted">
          <p>CLIPBee 주식회사(가칭) · 사업자 정보 및 계좌 안내는 시연용입니다.</p>
          <p>Copyright CLIPBee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
