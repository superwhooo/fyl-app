"use client";

import { useMemo, useState } from "react";

export type UploadStep =
  | "assets"
  | "information"
  | "review"
  | "complete";

export default function useUploadFlow() {
  const [step, setStep] =
    useState<UploadStep>("assets");

  const [uploading, setUploading] =
    useState(false);

  const [paused, setPaused] =
    useState(false);

  const [validated, setValidated] =
    useState(false);

  const [issueFilter, setIssueFilter] =
    useState<string | null>(null);

  const [selectedAssets, setSelectedAssets] =
    useState<number[]>([]);

  const assets = useMemo(
    () => [
      {
        id: 1,
        filename: "SKU882_front.png",
        issue: "Duplicate image detected",
      },
      {
        id: 2,
        filename: "SKU441.png",
        issue: "Missing product imagery",
      },
      {
        id: 3,
        filename: "IMG_6975.jpeg",
      },
    ],
    []
  );

  const filteredAssets =
    issueFilter === null
      ? assets
      : assets.filter((asset) =>
          asset.issue
        );

  return {
    step,
    setStep,

    uploading,
    setUploading,

    paused,
    setPaused,

    validated,
    setValidated,

    issueFilter,
    setIssueFilter,

    selectedAssets,
    setSelectedAssets,

    assets,
    filteredAssets,
  };
}