import { WatchScreen } from "@/features/player";
import type { WatchPageProps } from "../../../types/props";

export default async function WatchPage({ params }: WatchPageProps) {
  const { filmSlug } = await params;
  return <WatchScreen filmSlug={decodeURIComponent(filmSlug)} />;
}
