import { Navigate, useParams } from "react-router";
import { useTitles } from "@/entities/title";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { TitleEditor } from "../components/TitleEditor";

export function TitlePage() {
  const { titleId } = useParams();
  const titlesQuery = useTitles();

  return (
    <QueryStateView query={titlesQuery}>
      {(titles) => {
        const title = titles.find((candidate) => candidate.id === titleId);
        return title ? <TitleEditor key={title.id} title={title} /> : <Navigate to={APP_ROUTES.titles} replace />;
      }}
    </QueryStateView>
  );
}
