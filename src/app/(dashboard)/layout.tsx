// Modified for VDesai Mail (https://github.com/viralkavish/mailflare) on 2026-11-23 under GNU AGPL-3.0
"use client";

import type { ReactNode } from "react";
import { AppLayout } from "@/plugins/app-pages";

export default function Layout({ children }: { children: ReactNode }) {
	return <AppLayout app="app-email" layout="layout">{children}</AppLayout>;
}
