import { useState } from "react";
import { useSearchParams } from "react-router";
import { isFinished, useUploads } from "@/entities/upload";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { TITLE_PARAMETER } from "@/shared/constants/appRoutes";
import { DropZone } from "../components/DropZone";
import { UploadDialog } from "../components/UploadDialog";
import { UploadGroup } from "../components/UploadGroup";

export function UploadsPage() {
  const uploadsQuery = useUploads();
  const [searchParams] = useSearchParams();
  const [chosenFiles, setChosenFiles] = useState<readonly File[]>([]);

  return (
    <PageColumns>
      <PageHeader
        title="Uploads"
        description="A file uploads, gets checked, then converts one quality at a time. 480p finishes first, so a title can go live early."
      />
      <DropZone onFiles={setChosenFiles} />
      <QueryStateView query={uploadsQuery}>
        {(uploads) => (
          <>
            <UploadGroup
              heading="On the line"
              emptyText="Nothing is uploading or converting."
              uploads={uploads.filter((upload) => !isFinished(upload))}
            />
            <UploadGroup
              heading="Finished"
              emptyText="Finished files appear here."
              uploads={uploads.filter(isFinished)}
            />
          </>
        )}
      </QueryStateView>
      {chosenFiles.length > 0 ? (
        <UploadDialog
          files={chosenFiles}
          firstTitleId={searchParams.get(TITLE_PARAMETER) ?? undefined}
          onClose={() => setChosenFiles([])}
        />
      ) : null}
    </PageColumns>
  );
}
