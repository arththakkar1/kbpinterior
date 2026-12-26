import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import ExcelJS from "exceljs";
import {
  ADMIN_COOKIE_NAME,
  listInquiriesFromPB,
  verifySuperuserToken,
  type InquiryFormType,
  type InquiryRecord,
  type InquiryStatus,
} from "@/lib/pb";

const FORM_TYPE_LABELS: Record<InquiryFormType, string> = {
  contact: "Contact Form",
  design: "Project Enquiry",
  turnkey: "Turnkey Brief",
  visit: "Visit Request",
  kitchen: "Modular Kitchen",
};

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

function formatDateTimeIST(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDetails(details?: Record<string, unknown>): string {
  if (!details) return "";
  const parts: string[] = [];
  for (const [key, val] of Object.entries(details)) {
    if (val === "" || val === null || val === undefined) continue;
    if (Array.isArray(val) && val.length === 0) continue;
    const label = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (c) => c.toUpperCase())
      .trim();
    const formattedVal = Array.isArray(val) ? val.join(", ") : String(val);
    parts.push(`${label}: ${formattedVal}`);
  }
  return parts.join(" | ");
}

function escapeCsvCell(value: unknown): string {
  const s = String(value ?? "");
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function sanitizeSlug(raw: string): string {
  return (
    raw
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "all-time"
  );
}

function filterItems(
  items: InquiryRecord[],
  opts: { from?: string; to?: string; q?: string }
): InquiryRecord[] {
  const fromMs = opts.from ? Date.parse(opts.from) : NaN;
  const toMs = opts.to ? Date.parse(opts.to) : NaN;
  const q = opts.q?.trim().toLowerCase() || "";

  return items.filter((item) => {
    const t = Date.parse(item.submittedAt || "");
    if (!Number.isNaN(fromMs) && (Number.isNaN(t) || t < fromMs)) return false;
    if (!Number.isNaN(toMs) && (Number.isNaN(t) || t > toMs)) return false;

    if (!q) return true;
    const haystack = [
      item.name,
      item.email,
      item.phone,
      item.city,
      item.subject,
      item.message,
      item.formType,
      JSON.stringify(item.details || {}),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const format = url.searchParams.get("format") === "xlsx" ? "xlsx" : "csv";
    const formType = url.searchParams.get("formType") || undefined;
    const status = url.searchParams.get("status") || undefined;
    const from = url.searchParams.get("from") || undefined;
    const to = url.searchParams.get("to") || undefined;
    const q = url.searchParams.get("q") || undefined;
    const rangeLabel = url.searchParams.get("rangeLabel") || "All Time";

    const rawItems = await listInquiriesFromPB(token, {
      formType: formType && formType !== "all" ? formType : undefined,
      status: status && status !== "all" ? status : undefined,
    });
    const items = filterItems(rawItems, { from, to, q });

    const dateStamp = new Date().toISOString().slice(0, 10);
    const slug = sanitizeSlug(rangeLabel);

    if (format === "csv") {
      const headers = [
        "Submitted At (IST)",
        "Form Type",
        "Status",
        "Name",
        "Phone",
        "Email",
        "City",
        "Subject",
        "Message",
        "Source Page",
        "Extra Details",
        "Record ID",
      ];
      const rows = items.map((item) => [
        formatDateTimeIST(item.submittedAt),
        FORM_TYPE_LABELS[item.formType] || item.formType,
        STATUS_LABELS[item.status] || item.status,
        item.name,
        item.phone || "",
        item.email || "",
        item.city || "",
        item.subject || "",
        item.message || "",
        item.sourcePage || "/",
        formatDetails(item.details),
        item.id,
      ]);
      const csv =
        "\uFEFF" +
        [
          headers.map(escapeCsvCell).join(","),
          ...rows.map((r) => r.map(escapeCsvCell).join(",")),
        ].join("\r\n");

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="kbp-inquiries-${slug}-${dateStamp}.csv"`,
          "Cache-Control": "no-store, max-age=0",
        },
      });
    }

    // Build styled Excel (.xlsx) workbook with native Excel Table + Summary sheet
    const wb = new ExcelJS.Workbook();
    wb.creator = "KBP Interior Projects CMS";
    wb.created = new Date();

    const ws = wb.addWorksheet("Inquiries", {
      views: [{ state: "frozen", ySplit: 4 }],
      pageSetup: {
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
      },
    });

    const columns = [
      { name: "Submitted At (IST)", width: 22 },
      { name: "Form Type", width: 18 },
      { name: "Status", width: 13 },
      { name: "Name", width: 22 },
      { name: "Phone", width: 18 },
      { name: "Email", width: 26 },
      { name: "City", width: 16 },
      { name: "Subject", width: 26 },
      { name: "Message", width: 42 },
      { name: "Source Page", width: 20 },
      { name: "Extra Details", width: 38 },
      { name: "Record ID", width: 18 },
    ];

    columns.forEach((col, i) => {
      ws.getColumn(i + 1).width = col.width;
    });

    // Title Banner (Row 1)
    ws.mergeCells("A1:L1");
    const titleCell = ws.getCell("A1");
    titleCell.value = "KBP Interior Projects — Form Submissions & Enquiries";
    titleCell.font = { name: "Calibri", size: 15, bold: true, color: { argb: "FFFFFFFF" } };
    titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF18181B" } };
    titleCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    ws.getRow(1).height = 34;

    // Metadata Row (Row 2)
    ws.mergeCells("A2:L2");
    const metaCell = ws.getCell("A2");
    const filterNotes = [
      `Time Range: ${rangeLabel}`,
      formType && formType !== "all" ? `Form: ${FORM_TYPE_LABELS[formType as InquiryFormType] || formType}` : "Form: All",
      status && status !== "all" ? `Status: ${STATUS_LABELS[status as InquiryStatus] || status}` : "Status: All",
      `Records: ${items.length}`,
      `Exported: ${formatDateTimeIST(new Date().toISOString())}`,
    ];
    metaCell.value = filterNotes.join("   |   ");
    metaCell.font = { name: "Calibri", size: 10, italic: true, color: { argb: "FF52525B" } };
    metaCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF4F4F6" } };
    metaCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    ws.getRow(2).height = 22;

    ws.getRow(3).height = 8;

    const tableRows = items.map((item) => [
      formatDateTimeIST(item.submittedAt),
      FORM_TYPE_LABELS[item.formType] || item.formType,
      STATUS_LABELS[item.status] || item.status,
      item.name,
      item.phone || "",
      item.email || "",
      item.city || "",
      item.subject || "",
      item.message || "",
      item.sourcePage || "/",
      formatDetails(item.details),
      item.id,
    ]);

    if (tableRows.length > 0) {
      ws.addTable({
        name: "InquiriesTable",
        ref: "A4",
        headerRow: true,
        totalsRow: false,
        style: {
          theme: "TableStyleMedium2",
          showRowStripes: true,
          showColumnStripes: false,
        },
        columns: columns.map((c) => ({ name: c.name, filterButton: true })),
        rows: tableRows,
      });

      // Style header row explicitly for crisp architectural look
      const headerRow = ws.getRow(4);
      headerRow.height = 26;
      headerRow.eachCell((cell) => {
        cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFFFF" } };
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF27272A" } };
        cell.alignment = { vertical: "middle", horizontal: "left", wrapText: true };
        cell.border = {
          top: { style: "thin", color: { argb: "FF27272A" } },
          bottom: { style: "medium", color: { argb: "FF18181B" } },
          left: { style: "thin", color: { argb: "FF3F3F46" } },
          right: { style: "thin", color: { argb: "FF3F3F46" } },
        };
      });

      // Style data rows + status badge tint
      tableRows.forEach((rowData, idx) => {
        const row = ws.getRow(5 + idx);
        row.alignment = { vertical: "top", wrapText: true };
        row.eachCell((cell, colNumber) => {
          cell.font = { name: "Calibri", size: 10, color: { argb: "FF18181B" } };
          cell.border = {
            bottom: { style: "thin", color: { argb: "FFE4E4E7" } },
            left: { style: "thin", color: { argb: "FFE4E4E7" } },
            right: { style: "thin", color: { argb: "FFE4E4E7" } },
          };
          if (idx % 2 === 1) {
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFAFAFA" } };
          }
          if (colNumber === 3) {
            const st = String(rowData[2]);
            cell.font = {
              name: "Calibri",
              size: 10,
              bold: true,
              color: {
                argb:
                  st === "New"
                    ? "FF92400E"
                    : st === "Closed"
                      ? "FF065F46"
                      : "FF3F3F46",
              },
            };
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb:
                  st === "New"
                    ? "FFFEF3C7"
                    : st === "Closed"
                      ? "FFD1FAE5"
                      : "FFE4E4E7",
              },
            };
            cell.alignment = { vertical: "top", horizontal: "center" };
          }
        });
      });
    } else {
      const headerRow = ws.getRow(4);
      headerRow.height = 26;
      columns.forEach((col, i) => {
        const cell = headerRow.getCell(i + 1);
        cell.value = col.name;
        cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFFFF" } };
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF27272A" } };
        cell.alignment = { vertical: "middle", horizontal: "left" };
      });
      ws.mergeCells("A5:L5");
      const emptyCell = ws.getCell("A5");
      emptyCell.value = "No form submissions matched the selected time range and filters.";
      emptyCell.font = { name: "Calibri", size: 11, italic: true, color: { argb: "FF71717A" } };
      emptyCell.alignment = { vertical: "middle", horizontal: "center" };
      ws.getRow(5).height = 36;
    }

    // Executive Summary Sheet
    const summaryWs = wb.addWorksheet("Summary");
    summaryWs.getColumn(1).width = 24;
    summaryWs.getColumn(2).width = 14;

    summaryWs.mergeCells("A1:B1");
    const stTitle = summaryWs.getCell("A1");
    stTitle.value = "Export Summary";
    stTitle.font = { name: "Calibri", size: 14, bold: true, color: { argb: "FFFFFFFF" } };
    stTitle.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF18181B" } };
    stTitle.alignment = { vertical: "middle", indent: 1 };
    summaryWs.getRow(1).height = 30;

    summaryWs.getCell("A3").value = "Time Range";
    summaryWs.getCell("B3").value = rangeLabel;
    summaryWs.getCell("A4").value = "Total Submissions";
    summaryWs.getCell("B4").value = items.length;
    summaryWs.getCell("A3").font = { bold: true };
    summaryWs.getCell("A4").font = { bold: true };

    const statusRows: [string, number][] = [
      ["New", items.filter((i) => i.status === "new").length],
      ["Contacted", items.filter((i) => i.status === "contacted").length],
      ["Closed", items.filter((i) => i.status === "closed").length],
    ];
    summaryWs.addTable({
      name: "StatusSummaryTable",
      ref: "A6",
      headerRow: true,
      style: { theme: "TableStyleMedium2", showRowStripes: true },
      columns: [{ name: "Status" }, { name: "Count" }],
      rows: statusRows,
    });

    const typeRows: [string, number][] = (
      ["contact", "design", "turnkey", "visit", "kitchen"] as InquiryFormType[]
    ).map((ft) => [
      FORM_TYPE_LABELS[ft],
      items.filter((i) => i.formType === ft).length,
    ]);
    summaryWs.addTable({
      name: "FormTypeSummaryTable",
      ref: "A11",
      headerRow: true,
      style: { theme: "TableStyleMedium2", showRowStripes: true },
      columns: [{ name: "Form Type" }, { name: "Count" }],
      rows: typeRows,
    });

    const arrayBuffer = await wb.xlsx.writeBuffer();

    return new NextResponse(new Uint8Array(arrayBuffer as ArrayBuffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="kbp-inquiries-${slug}-${dateStamp}.xlsx"`,
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Export inquiries failed:", error);
    return NextResponse.json(
      { error: "Failed to export submissions" },
      { status: 500 }
    );
  }
}
