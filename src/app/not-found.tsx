import { buttonClass } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-start justify-center gap-4 px-5">
      <h1 className="title-page">Esta página não existe.</h1>
      <p className="text-muted">O endereço pode ter mudado. Volte ao início e siga pelo menu.</p>
      <Link href="/" className={buttonClass()}>Voltar ao início</Link>
    </main>
  );
}
