"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  X,
  File
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type UploadStatus = "idle" | "uploading" | "success" | "error";

interface FileWithStatus {
  file: File;
  id: string;
  progress: number;
  status: UploadStatus;
}

export function UploadZone() {
  const [files, setFiles] = useState<FileWithStatus[]>([]);

  const simulateUpload = useCallback((id: string) => {
    setFiles((prev) => 
      prev.map(f => f.id === id ? { ...f, status: "uploading" } : f)
    );

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 10) + 5;
      
      if (progress >= 100) {
        clearInterval(interval);
        setFiles((prev) => 
          prev.map(f => f.id === id ? { ...f, progress: 100, status: "success" } : f)
        );
      } else {
        setFiles((prev) => 
          prev.map(f => f.id === id ? { ...f, progress } : f)
        );
      }
    }, 300);
  }, []);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map((file) => ({
      file,
      id: Math.random().toString(36).substring(7),
      progress: 0,
      status: "idle" as UploadStatus,
    }));
    
    setFiles((prev) => [...prev, ...newFiles]);
    
    newFiles.forEach((fileObj) => {
      simulateUpload(fileObj.id);
    });
  }, [simulateUpload]);

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter(f => f.id !== id));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
  });

  return (
    <div className="w-full space-y-6">
      <div 
        {...getRootProps()} 
        className={cn(
          "relative flex flex-col items-center justify-center w-full h-64 px-4 py-8 border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer bg-card",
          isDragActive 
            ? "border-primary bg-primary/5" 
            : "border-border hover:border-primary/50 hover:bg-muted/50"
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className={cn(
            "p-4 rounded-full transition-colors",
            isDragActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
          )}>
            <UploadCloud className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">
              PDF, JPEG, or PNG (max. 50MB)
            </p>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Uploading files</h3>
          <div className="space-y-3">
            {files.map((fileObj) => (
              <div 
                key={fileObj.id} 
                className="flex flex-col gap-2 p-4 border border-border rounded-lg bg-card shadow-sm transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-md text-muted-foreground">
                      <File className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground truncate max-w-[200px] sm:max-w-xs">
                        {fileObj.file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {fileObj.status === "uploading" && (
                      <span className="text-xs font-medium text-muted-foreground">
                        {fileObj.progress}%
                      </span>
                    )}
                    {fileObj.status === "success" && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    )}
                    {fileObj.status === "error" && (
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(fileObj.id);
                      }}
                      className="p-1 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {fileObj.status === "uploading" && (
                  <Progress value={fileObj.progress} className="h-1.5" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
