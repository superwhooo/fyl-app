"use client";

import Surface from "@/components/surfaces/surface";
import SurfaceHeader from "@/components/surfaces/surface-header";
import SurfaceContent from "@/components/surfaces/surface-content";

import AssetDropzone from "@/components/ingestion/asset-dropzone";
import SourceLinkInput from "@/components/ingestion/source-link-input";
import UploadQueue from "@/components/ingestion/upload-queue";

type Props = {
  uploading: boolean;
  onUpload: () => void;
};

export default function UploadFlow({
  uploading,
  onUpload,
}: Props) {
  return (
    <Surface className="overflow-hidden">
      <SurfaceHeader
        title="Product Assets"
        description="Add product images using files or links."
      />

      <SurfaceContent className="space-y-5">
        <AssetDropzone
          onClick={onUpload}
        />

        <SourceLinkInput />

        {uploading && (
          <UploadQueue
            progress={42}
            uploaded={4221}
            total={10000}
          />
        )}
      </SurfaceContent>
    </Surface>
  );
}