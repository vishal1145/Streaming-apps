import { WatchScreen } from "@/features/player";
import type { WatchPageProps } from "../../../types/props";

export default async function WatchPage({ params }: WatchPageProps) {
  const { filmId } = await params;
  return <WatchScreen filmId={filmId} />;
}
