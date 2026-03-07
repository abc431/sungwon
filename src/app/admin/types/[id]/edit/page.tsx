import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";
import { TypeForm } from "@/components/admin/type-form";

interface Props {
  params: Promise<{ id: string }>;
}

async function getType(id: string) {
  const type = await prisma.insulationType.findUnique({
    where: { id: parseInt(id, 10) },
  });
  return type;
}

export default async function EditTypePage({ params }: Props) {
  const { id } = await params;
  const type = await getType(id);

  if (!type) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/types"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        단열재 종류 목록
      </Link>

      <div className="mt-6 rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">단열재 종류 수정</h1>
        <div className="mt-8">
          <TypeForm initialData={type} />
        </div>
      </div>
    </div>
  );
}
