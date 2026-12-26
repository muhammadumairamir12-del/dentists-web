import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export interface VoucherBookingData {
  bookingId: string;
  serviceTitle: string;
  duration: string;
  priceLabel: string;
  doctorName: string;
  date: string;
  time: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  status: string;
}

export async function generateBookingVoucherPdf(
  booking: VoucherBookingData
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 420]); // Half-letter / landscape pass
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const navy = rgb(0.059, 0.153, 0.267); // #0F2744
  const blue = rgb(0.086, 0.408, 0.78); // #1668C7
  const muted = rgb(0.196, 0.282, 0.4); // #324866
  const softBlue = rgb(0.953, 0.976, 1); // #F3F9FF
  const border = rgb(0.831, 0.89, 1); // #D4E3FF

  // Background card
  page.drawRectangle({
    x: 28,
    y: 28,
    width: 539.28,
    height: 364,
    color: rgb(1, 1, 1),
    borderColor: border,
    borderWidth: 1.5,
  });

  // Top header bar
  page.drawRectangle({
    x: 28,
    y: 328,
    width: 539.28,
    height: 64,
    color: softBlue,
  });

  page.drawText("BrightNest Dental Studio", {
    x: 48,
    y: 362,
    size: 18,
    font: fontBold,
    color: navy,
  });
  page.drawText("APPOINTMENT PASS & CHECK-IN VOUCHER", {
    x: 48,
    y: 344,
    size: 9.5,
    font: fontBold,
    color: blue,
  });

  page.drawText(`Ref #${booking.bookingId}`, {
    x: 420,
    y: 356,
    size: 12,
    font: fontBold,
    color: navy,
  });

  // Service title
  page.drawText("SCHEDULED TREATMENT", {
    x: 48,
    y: 294,
    size: 9,
    font: fontBold,
    color: blue,
  });
  page.drawText(booking.serviceTitle, {
    x: 48,
    y: 272,
    size: 17,
    font: fontBold,
    color: navy,
  });
  page.drawText(
    `${booking.duration}  |  ${booking.priceLabel}  |  ${booking.doctorName}`,
    {
      x: 48,
      y: 252,
      size: 11,
      font: fontRegular,
      color: muted,
    }
  );

  // Divider
  page.drawLine({
    start: { x: 48, y: 234 },
    end: { x: 547, y: 234 },
    thickness: 1,
    color: border,
  });

  // Grid details
  const rows: [string, string, string, string][] = [
    ["DATE & TIME", `${booking.date} at ${booking.time}`, "PATIENT", booking.patientName],
    ["STUDIO LOCATION", "420 Willowbrook Ave, Suite 200", "PHONE", booking.patientPhone],
    ["FRONT DESK", "(555) 234-8910", "STATUS", booking.status.toUpperCase()],
  ];

  let yPos = 206;
  for (const [lLabel, lVal, rLabel, rVal] of rows) {
    page.drawText(lLabel, {
      x: 48,
      y: yPos,
      size: 8.5,
      font: fontBold,
      color: muted,
    });
    page.drawText(lVal, {
      x: 48,
      y: yPos - 15,
      size: 11.5,
      font: fontBold,
      color: navy,
    });

    page.drawText(rLabel, {
      x: 320,
      y: yPos,
      size: 8.5,
      font: fontBold,
      color: muted,
    });
    page.drawText(rVal, {
      x: 320,
      y: yPos - 15,
      size: 11.5,
      font: fontBold,
      color: navy,
    });

    yPos -= 46;
  }

  // Footer note
  page.drawText(
    "Please arrive 10 minutes early. Free rescheduling or cancellation up to 24 hours before your visit.",
    {
      x: 48,
      y: 48,
      size: 9,
      font: fontRegular,
      color: muted,
    }
  );

  return pdfDoc.save();
}
