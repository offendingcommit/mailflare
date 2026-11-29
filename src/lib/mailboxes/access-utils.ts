import type { AppDatabase } from "@/db";
import { UNLOCKED_ENTITLEMENTS } from "@/lib/licenses/constants";

/** Shared inboxes work on every install of this fork, so no license row is read. */
export async function isTeamMailboxSharingEnabled(_db: AppDatabase): Promise<boolean> {
	return UNLOCKED_ENTITLEMENTS.canShareMailboxes;
}
