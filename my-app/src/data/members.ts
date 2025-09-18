export type Member = {
  id: string;
  name: string;      // Thai name
  nameEn: string;    // English name
  nickname?: string;
  role: string;
  bio: string;       // Freeform, human‑like tone
  heightCm: number;
  ageYears: number;
  weightKg: number;
  hometown?: string;
  interests?: string[];
  socials?: {
    github?: string;
    twitter?: string;
  };
  email?: string;
};

// No sample members. Keep array empty; add via UI/store only.
export const members: Member[] = [];

export function getMemberById(id: string) {
  return members.find((m) => m.id === id);
}
