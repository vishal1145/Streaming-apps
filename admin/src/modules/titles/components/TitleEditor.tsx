import { useState } from "react";
import { Link } from "react-router";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { ChevronLeftIcon } from "@/shared/components/icons/commonIcons";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { TITLE_TABS } from "../lib/titleOptions";
import { useTitleVideos } from "../queries/useTitleVideos";
import type { TitleTab } from "../types/editor";
import type { TitleProps } from "../types/props";
import { ArtworkTab } from "./ArtworkTab";
import { DetailsTab } from "./DetailsTab";
import { ScenesTab } from "./ScenesTab";
import { SubtitlesTab } from "./SubtitlesTab";
import { TitleActions } from "./TitleActions";
import { TitleBanner } from "./TitleBanner";
import { TitleSide } from "./TitleSide";
import { VideosTab } from "./VideosTab";

export function TitleEditor({ title }: TitleProps) {
  const [tab, setTab] = useState<TitleTab>("videos");
  const videosQuery = useTitleVideos(title.id);

  return (
    <PageColumns side={<TitleSide title={title} />} sideLabel="How viewers see it">
      <Link
        to={APP_ROUTES.titles}
        className="mb-4 inline-flex items-center gap-1.5 font-bold text-soft hover:text-strong focus-visible:outline-2 focus-visible:outline-accent"
      >
        <ChevronLeftIcon className="size-4.5" />
        Titles
      </Link>
      <TitleBanner title={title} />
      <TitleActions title={title} />
      <ChipGroup label="Parts of this title" options={TITLE_TABS} selected={tab} onSelect={setTab} className="mb-6" />
      {tab === "details" ? <DetailsTab title={title} /> : null}
      {tab === "artwork" ? <ArtworkTab title={title} /> : null}
      <QueryStateView query={videosQuery}>
        {(videos) => (
          <>
            {tab === "videos" ? <VideosTab title={title} videos={videos} /> : null}
            {tab === "subtitles" ? <SubtitlesTab title={title} videos={videos} /> : null}
            {tab === "scenes" ? <ScenesTab title={title} videos={videos} /> : null}
          </>
        )}
      </QueryStateView>
    </PageColumns>
  );
}
