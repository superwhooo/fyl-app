"use client";

import MetricCard from "@/components/data/metric-card";

import Stack from "@/components/ui/stack";
import Heading from "@/components/ui/heading";
import Text from "@/components/ui/text";
import Divider from "@/components/ui/divider";
import Cluster from "@/components/ui/cluster";

import ActionChip from "@/components/actions/action-chip";

import AssetViewer from "@/components/review/asset-viewer";
import AssetRow from "@/components/review/asset-row";
import ValidationState from "@/components/review/validation-state";

export default function UploadReview() {
  return (
    <>
      <div className="px-8 py-7">
        <Stack gap="sm">
          <Heading size="lg">
            Review
          </Heading>

          <Text muted>
            Validate assets and
            resolve issues before
            processing.
          </Text>
        </Stack>
      </div>

      <Divider />

      <div className="grid flex-1 min-h-0 grid-cols-[280px_320px_1fr] overflow-hidden">
        
        {/* STATUS */}
        <div className="border-r border-zinc-900 p-5">
          <Stack gap="md">
            <MetricCard
              label="Files Uploaded"
              value="10,482"
              positive
            />

            <MetricCard
              label="Issues Found"
              value="24"
            />

            <ValidationState
              valid={false}
              issueCount={24}
            />
          </Stack>
        </div>

        {/* ISSUES */}
        <div className="border-r border-zinc-900 p-5">
          <Stack gap="sm">
            <ActionChip active>
              Missing Metadata
            </ActionChip>

            <ActionChip>
              Duplicate Assets
            </ActionChip>

            <ActionChip>
              Unsupported Files
            </ActionChip>

            <ActionChip>
              Resolution Mismatch
            </ActionChip>
          </Stack>
        </div>

        {/* VIEWER */}
        <AssetViewer
          toolbar={
            <Cluster>
              <ActionChip active>
                All Files
              </ActionChip>

              <ActionChip>
                Selected
              </ActionChip>

              <ActionChip>
                Issues
              </ActionChip>
            </Cluster>
          }
        >
          <Stack gap="sm">
            <AssetRow
              filename="SKU-882_front.png"
              issue="Duplicate image detected"
            />

            <AssetRow
              filename="SKU-771_back.png"
            />

            <AssetRow
              filename="SKU-221_side.png"
              issue="Missing metadata"
            />

            <AssetRow
              filename="IMG_9292.png"
            />
          </Stack>
        </AssetViewer>
      </div>
    </>
  );
}