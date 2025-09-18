"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMembers } from "@/store/membersStore";

export default function MemberDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const all = useMembers((s) => s.members);
  const member = all.find((m) => m.id === id);
  if (!member) {
    return (
      <main className="p-6">
        <p>ไม่พบสมาชิกที่ร้องขอ</p>
        <div className="mt-6">
          <Link className="text-sm hover:underline" href="/member">← Back to list</Link>
        </div>
      </main>
    );
  }

  return (
    <div>
      <h1 className="uppercase tracking-tight">{member.name}</h1>
      <p className="text-sm text-gray-600 mt-1">{member.nameEn}{member.nickname ? ` • ${member.nickname}` : ''}</p>
      <p className="text-sm text-gray-500 mt-1">{member.role}</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <p className="text-base leading-7">{member.bio}</p>
        </div>
        <div className="space-y-2 text-sm">
          {member.hometown && (
            <div className="flex justify-between border-b py-1"><span className="text-gray-500">บ้านเกิด</span><span>{member.hometown}</span></div>
          )}
          {member.ageYears ? (
            <div className="flex justify-between border-b py-1"><span className="text-gray-500">อายุ</span><span>{member.ageYears} ปี</span></div>
          ) : null}
          {member.email && (
            <div className="flex justify-between border-b py-1"><span className="text-gray-500">อีเมล</span><a className="underline" href={`mailto:${member.email}`}>{member.email}</a></div>
          )}
          {member.socials && (member.socials.github || member.socials.twitter) && (
            <div className="flex justify-between border-b py-1">
              <span className="text-gray-500">โซเชียล</span>
              <span className="space-x-3">
                {member.socials.github && (
                  <a className="underline" href={`https://github.com/${member.socials.github}`} target="_blank" rel="noreferrer">GitHub</a>
                )}
                {member.socials.twitter && (
                  <a className="underline" href={`https://twitter.com/${member.socials.twitter.replace(/^@/, '')}`} target="_blank" rel="noreferrer">Twitter</a>
                )}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <Link className="text-sm hover:underline" href="/member">← กลับหน้ารายชื่อ</Link>
      </div>
    </div>
  );
}
