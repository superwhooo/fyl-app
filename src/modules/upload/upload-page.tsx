"use client";

import { useState } from "react";

import Workspace from "@/components/surfaces/workspace";
import Panel from "@/components/surfaces/panel";

import Stack from "@/components/ui/stack";
import Cluster from "@/components/ui/cluster";
import Heading from "@/components/ui/heading";

import WorkflowTabs from "@/components/navigation/workflow-tabs";

import ActionBar from "@/components/actions/action-bar";

import UploadAssets from "./upload-assets";
import UploadInformation from "./upload-information";
import UploadReview from "./upload-review";
import UploadComplete from "./upload-complete";

const steps = [
  {
    id: "images",
    label: "Product Assets",
  },
  {
    id: "information",
    label: "Product Information",
  },
  {
    id: "review",
    label: "Review",
  },
] as const;

type Step =
  | "images"
  | "information"
  | "review";

export default function UploadPage() {
  const [currentStep, setCurrentStep] =
    useState<Step>("images");

  const [completed, setCompleted] =
    useState(false);

  const [files, setFiles] = useState<
    File[]
  >([]);

  const [sourceLink, setSourceLink] =
    useState("");

  const handleFiles = (
    incoming: File[]
  ) => {
    setFiles((previous) => [
      ...previous,
      ...incoming,
    ]);
  };

  const goNext = () => {
    if (
      currentStep === "images"
    ) {
      setCurrentStep(
        "information"
      );

      return;
    }

    if (
      currentStep ===
      "information"
    ) {
      setCurrentStep("review");

      return;
    }

    if (
      currentStep === "review"
    ) {
      setCompleted(true);
    }
  };

  const goBack = () => {
    if (
      currentStep ===
      "information"
    ) {
      setCurrentStep("images");

      return;
    }

    if (
      currentStep === "review"
    ) {
      setCurrentStep(
        "information"
      );
    }
  };

  const restartWorkflow = () => {
    setCompleted(false);

    setCurrentStep("images");

    setFiles([]);

    setSourceLink("");
  };

  return (
    <Workspace>
      <Stack
        gap="lg"
        className="h-full"
      >
        <Cluster className="gap-10">
          <Heading size="xl">
            {'>/upload'}
          </Heading>

          {!completed && (
            <WorkflowTabs
              steps={[...steps]}
              active={
                currentStep
              }
            />
          )}
        </Cluster>

        <Panel className="flex flex-1 min-h-0 flex-col overflow-hidden p-0">
          {!completed && (
            <>
              {currentStep ===
                "images" && (
                <UploadAssets
                  files={files}
                  sourceLink={
                    sourceLink
                  }
                  onFiles={
                    handleFiles
                  }
                  onSourceLinkChange={
                    setSourceLink
                  }
                />
              )}

              {currentStep ===
                "information" && (
                <UploadInformation />
              )}

              {currentStep ===
                "review" && (
                <UploadReview />
              )}

              <ActionBar
                step={currentStep}
                uploading={
                  files.length > 0 ||
                  sourceLink.length >
                    0
                }
                paused={false}
                onNext={goNext}
                onBack={goBack}
              />
            </>
          )}

          {completed && (
            <UploadComplete
              onRestart={
                restartWorkflow
              }
            />
          )}
        </Panel>
      </Stack>
    </Workspace>
  );
}