import type { LicenseEntitlements, LicensePlan } from "./types";

export const LICENSE_PRODUCT_IDS: Record<Exclude<LicensePlan, "community">, string> = {
	pro: "ebafa58f-af9f-4b8a-a48d-6cfd44dd2053",
	team: "6e42b54c-3221-4f8f-93a7-bab494f9e224",
};

export const LICENSE_STATUS_CHANGED_EVENT = "mailflare:license-status-changed";

/**
 * This fork unlocks every paid feature on every install, with or without a license key:
 * accounts with no seat cap, branding, forwarding, shared inboxes and booking hosts.
 */
export const UNLOCKED_ENTITLEMENTS: Readonly<LicenseEntitlements> = Object.freeze({
	plan: "team",
	canCustomizeBranding: true,
	canManageAccounts: true,
	canShareMailboxes: true,
	accountSeatLimit: null,
	canForwardEmail: true,
});
