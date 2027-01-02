import React from "react";
import { Description } from "@/ui/description";

type DatasetUploadDescriptionProps = {
  fileSizeLimit: number;
  className?: string;
};

const DatasetUploadDescription: React.FC<DatasetUploadDescriptionProps> = ({
  fileSizeLimit,
  className = "tracking-normal",
}) => (
  <Description className={className}>
    Supported formats: .csv, .json, .jsonl/.ndjson. File can be up to{" "}
    {fileSizeLimit}MB in size and will be processed in the background.
  </Description>
);

export default DatasetUploadDescription;
