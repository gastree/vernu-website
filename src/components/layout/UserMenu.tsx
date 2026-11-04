import Link from "next/link";
import { buttonClass } from "@/components/ui/button-styles";
import { signOut } from "@/lib/actions";
import { getCurrentUser } from "@/lib/session";

export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link href="/signin" className={buttonClass({ variant: "text", size: "sm", className: "px-2" })}>
        Sign in
      </Link>
    );
  }

  return (
    <form action={signOut} className="flex items-center gap-2">
      <span className="hidden text-sm sm:inline">
        Hi, <span className="font-semibold">{user.name.split(" ")[0]}</span>
      </span>
      <button type="submit" className={buttonClass({ variant: "text", size: "sm", className: "px-2 text-smoke hover:text-ink" })}>
        Sign out
      </button>
    </form>
  );
}
