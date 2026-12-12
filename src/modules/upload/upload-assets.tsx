"use client";

import Stack from "@/components/ui/stack";
import Heading from "@/components/ui/heading";
import Text from "@/components/ui/text";
import Divider from "@/components/ui/divider";

import AssetDropzone from "@/components/ingestion/asset-dropzone";
import SourceLinkInput from "@/components/ingestion/source-link-input";

type Props = {
  files: File[];
  sourceLink: string;

  onFiles: (
    files: File[]
  ) => void;

  onSourceLinkChange: (
    value: string
  ) => void;
};

export default function UploadAssets({
  files,
  sourceLink,
  onFiles,
  onSourceLinkChange,
}: Props) {
  return (
    <>
      <div className="px-8 py-7">
        <Stack gap="sm">
          <Heading size="lg">
            Product Assets
          </Heading>

          <Text muted>
            Add product images
            using files or links.
          </Text>
        </Stack>
      </div>

      <Divider />

      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto px-8 py-8">
        <AssetDropzone
          files={files}
          onFiles={onFiles}
        />

        <SourceLinkInput
          value={sourceLink}
          onChange={
            onSourceLinkChange
          }
        />
      </div>
    </>
  );
}