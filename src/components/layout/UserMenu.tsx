import Link from "next/link";
import { signOut } from "@/lib/actions";
import { getCurrentUser } from "@/lib/session";

export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link href="/signin" className="rounded-full px-3.5 py-2 text-sm font-semibold hover:bg-mist">
        Sign in
      </Link>
    );
  }

  return (
    <form action={signOut} className="flex items-center gap-2">
      <span className="hidden text-sm sm:inline">
        Hi, <span className="font-semibold">{user.name.split(" ")[0]}</span>
      </span>
      <button type="submit" className="rounded-full px-3 py-2 text-sm font-semibold text-smoke hover:bg-mist hover:text-ink">
        Sign out
      </button>
    </form>
  );
}
