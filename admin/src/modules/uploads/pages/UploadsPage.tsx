import { isFinished, useUploadActions, useUploads } from "@/entities/upload";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { DropZone } from "../components/DropZone";
import { UploadGroup } from "../components/UploadGroup";

export function UploadsPage() {
  const uploadsQuery = useUploads();
  const { start } = useUploadActions();

  return (
    <PageColumns>
      <PageHeader
        title="Uploads"
        description="A file uploads, gets checked, then converts one quality at a time. 480p finishes first, so a title can go live early."
      />
      <DropZone onFiles={(files) => start.mutate(files)} />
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
    </PageColumns>
  );
}
