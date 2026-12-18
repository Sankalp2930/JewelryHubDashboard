import { Upload, AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface FileUploadSectionProps {
  title: string;
  description?: string;
  acceptedFormats: string[];
  icon?: React.ReactNode;
}

export function FileUploadSection({
  title,
  description,
  acceptedFormats,
}: FileUploadSectionProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    const extension = file.name.split(".").pop()?.toLowerCase();
    const validFormats = acceptedFormats.map((f) =>
      f.toLowerCase().replace(".", ""),
    );

    if (validFormats.includes(extension || "")) {
      setFileName(file.name);
      setUploadStatus("success");
      setTimeout(() => setUploadStatus("idle"), 3000);
    } else {
      setUploadStatus("error");
      setTimeout(() => setUploadStatus("idle"), 3000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
      {/* Section Header */}
      <div className="mb-3 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-slate-900">
          {title}
        </h3>
        {description && (
          <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600">
            {description}
          </p>
        )}
        <p className="mt-1.5 sm:mt-2 text-xs text-slate-500">
          Only {acceptedFormats.join(" and ")} files are allowed.
        </p>
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative rounded-lg border-2 border-dashed p-4 sm:p-8 text-center transition-all",
          isDragActive
            ? "border-blue-400 bg-blue-50"
            : "border-slate-300 bg-slate-50 hover:border-slate-400",
        )}
      >
        <input
          type="file"
          accept={acceptedFormats.join(",")}
          onChange={handleInputChange}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />

        <div className="pointer-events-none flex flex-col items-center gap-1.5 sm:gap-2">
          {uploadStatus === "success" ? (
            <>
              <Check className="h-8 sm:h-10 w-8 sm:w-10 text-green-500" />
              <p className="text-xs sm:text-sm font-semibold text-green-700">
                {fileName} uploaded
              </p>
            </>
          ) : uploadStatus === "error" ? (
            <>
              <AlertCircle className="h-8 sm:h-10 w-8 sm:w-10 text-red-500" />
              <p className="text-xs sm:text-sm font-semibold text-red-700">
                Invalid file format
              </p>
            </>
          ) : (
            <>
              <Upload className="h-8 sm:h-10 w-8 sm:w-10 text-slate-400" />
              <p className="text-xs sm:text-sm font-semibold text-slate-900">
                Drag and drop or click to select
              </p>
              <p className="text-xs text-slate-600">
                Your file will be securely uploaded
              </p>
            </>
          )}
        </div>
      </div>

      {/* File Info or Upload Button */}
      {fileName && (
        <div className="mt-2 sm:mt-4 flex items-center justify-between rounded-lg bg-green-50 p-2 sm:p-3 border border-green-200 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Check className="h-4 sm:h-5 w-4 sm:w-5 text-green-600 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-green-900 truncate">
              {fileName}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFileName(null)}
            className="text-green-700 hover:text-green-900 text-xs sm:text-sm flex-shrink-0"
          >
            Change
          </Button>
        </div>
      )}
    </div>
  );
}
