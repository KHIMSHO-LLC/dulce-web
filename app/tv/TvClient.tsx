"use client";

import dynamic from "next/dynamic";

/** The TV screen reads localStorage and the browser's language on its first
 *  render, so it never renders on the server. */
const TvScreen = dynamic(() => import("./TvScreen"), { ssr: false });

export default function TvClient() {
  return <TvScreen />;
}
