"use client";

import Stack from "@/components/ui/stack";
import Heading from "@/components/ui/heading";
import Text from "@/components/ui/text";
import Divider from "@/components/ui/divider";

import ProductInformationOptions from "@/components/data/product-information-options";

export default function UploadInformation() {
  return (
    <>
      <div className="px-8 py-7">
        <Stack gap="sm">
          <Heading size="lg">
            Product Information
          </Heading>

          <Text muted>
            Choose how you want
            to add product
            information.
          </Text>
        </Stack>
      </div>

      <Divider />

      <div className="flex flex-1 min-h-0 flex-col overflow-y-auto px-8 py-8">
        <ProductInformationOptions />
      </div>
    </>
  );
}