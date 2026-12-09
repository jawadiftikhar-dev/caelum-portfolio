"use client";

import { Download, Printer } from "lucide-react";
import { toast } from "@/lib/toast";
import { withBasePath } from "@/lib/utils";

export function ResumeActions() {
  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      <a
        href={withBasePath("/resume/elias-caelum-resume.pdf")}
        download
        onClick={() => {
          toast.success("Download started", {
            description: "Your PDF résumé is on its way.",
          });
        }}
        className="btn btn-primary"
      >
        <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
        Download PDF
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="btn btn-outline"
      >
        <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
        Print this page
      </button>
    </div>
  );
}
