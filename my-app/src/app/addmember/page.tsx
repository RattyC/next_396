"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useMembers } from "@/store/membersStore";

type FormData = {
  nameTh: string;
  nameEn: string;
  email?: string;
  height: number;
  age: number;
};

export default function AddMemberPage() {
  const router = useRouter();
  const addMember = useMembers((s) => s.addMember);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      nameTh: "",
      nameEn: "",
      email: "",
      height: undefined as unknown as number,
      age: undefined as unknown as number,
    },
  });

  const onSubmit = (data: FormData) => {
    const id = addMember({
      name: data.nameTh,
      nameEn: data.nameEn,
      email: data.email,
      heightCm: Number(data.height),
      ageYears: Number(data.age),
    });
    reset();
    router.push(`/member/${id}`);
  };

  return (
    <div>
      <h1 className="uppercase tracking-tight">เพิ่มสมาชิกใหม่</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 max-w-md space-y-4">
        <div>
          <label className="block text-sm" htmlFor="nameTh">ชื่อ (TH)</label>
          <input
            id="nameTh"
            className="mt-1 w-full rounded border p-2"
            {...register("nameTh", { required: "กรุณากรอกชื่อภาษาไทย" })}
            placeholder="เช่น สมชาย ใจดี"
          />
          {errors.nameTh && (
            <p className="text-red-600 text-sm">{errors.nameTh.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm" htmlFor="nameEn">ชื่อ (EN)</label>
          <input
            id="nameEn"
            className="mt-1 w-full rounded border p-2"
            {...register("nameEn", { required: "กรุณากรอกชื่อภาษาอังกฤษ" })}
            placeholder="Somchai Jaidee"
          />
          {errors.nameEn && (
            <p className="text-red-600 text-sm">{errors.nameEn.message}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm" htmlFor="height">ส่วนสูง (ซม.)</label>
            <input
              id="height"
              type="number"
              min={0}
              className="mt-1 w-full rounded border p-2"
              {...register("height", {
                required: "กรุณากรอกส่วนสูง",
                valueAsNumber: true,
                min: { value: 1, message: "ต้องมากกว่า 0" },
              })}
              placeholder="172"
            />
            {errors.height && (
              <p className="text-red-600 text-sm">{String(errors.height.message)}</p>
            )}
          </div>
          <div>
            <label className="block text-sm" htmlFor="age">อายุ (ปี)</label>
            <input
              id="age"
              type="number"
              min={0}
              className="mt-1 w-full rounded border p-2"
              {...register("age", {
                required: "กรุณากรอกอายุ",
                valueAsNumber: true,
                min: { value: 1, message: "ต้องมากกว่า 0" },
              })}
              placeholder="21"
            />
            {errors.age && (
              <p className="text-red-600 text-sm">{String(errors.age.message)}</p>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm" htmlFor="email">อีเมล (ถ้ามี)</label>
          <input
            id="email"
            type="email"
            className="mt-1 w-full rounded border p-2"
            {...register("email")}
            placeholder="name@email.com"
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded bg-black px-4 py-2 text-white hover:bg-black/80 disabled:opacity-50"
          >
            บันทึก
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded border px-4 py-2 hover:bg-gray-50"
          >
            ล้างฟอร์ม
          </button>
        </div>
      </form>
    </div>
  );
}
