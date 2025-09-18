"use client";

import Link from "next/link";
import { useMembers } from "@/store/membersStore";

function initials(name: string, fallback: string) {
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] || "";
  const b = parts[1]?.[0] || "";
  const result = (a + b).toUpperCase();
  return result || fallback.slice(0, 2).toUpperCase();
}

export default function MemberPage() {
  const members = useMembers((s) => s.members);
  return (
    <div>
      <h1 className="uppercase tracking-tight">สมาชิก</h1>
      <p className="text-sm text-gray-600 mt-1">ทั้งหมด {members.length} คน</p>

      {members.length === 0 ? (
        <div className="mt-6 rounded-lg border bg-white p-6">
          <p className="text-sm text-gray-600">ยังไม่มีสมาชิก</p>
          <Link href="/addmember" className="mt-3 inline-block rounded bg-black px-3 py-2 text-white hover:bg-black/80 text-sm">เพิ่มสมาชิกคนแรก</Link>
        </div>
      ) : (
        <div className="mt-6 bg-white rounded-lg border">
          <ul className="divide-y">
            {members.map((m) => (
              <li key={m.id}>
                <Link
                  href={`/member/${m.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold">
                    {initials(m.name, m.nameEn)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium">{m.name}</div>
                    <div className="truncate text-xs text-gray-600">{m.nameEn}</div>
                  </div>
                  <div className="text-xs text-gray-500">{m.role}</div>
                  <span className="ml-2 text-gray-300">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
