import jsPDF from "jspdf";
import { CartItem } from "@/contexts/CartContext";

export interface PDFConfig {
  companyName?: string;
  companyEmail?: string;
  companyPhone?: string;
  customerName?: string;
  customerPhone?: string;
  invoiceNumber?: string;
  taxRate?: number;
  currency?: string;
  headerImage?: string;
  footerText?: string;
}

export const generatePDF = async (
  items: CartItem[],
  totalSize: string,
  totalPrice: number,
  config: PDFConfig = {}
): Promise<void> => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPosition = 20;

  const {
    companyName = "PIXEL PC",
    companyEmail = "pixelpc@gmail.com",
    companyPhone = "01559665337",
    customerName = "",
    customerPhone = "",
    invoiceNumber = `ORDER-${Date.now()}`,
    footerText = "Thank you for your order! Contact us on WhatsApp for download details.",
  } = config;

  const primaryColor: [number, number, number] = [120, 60, 200];
  const secondaryColor: [number, number, number] = [0, 200, 210];
  const textColor: [number, number, number] = [51, 51, 51];

  // Header
  pdf.setFillColor(...primaryColor);
  pdf.rect(0, 0, pageWidth, 40, "F");

  pdf.setFontSize(28);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(255, 255, 255);
  pdf.text(companyName, 15, 20);

  pdf.setFontSize(10);
  pdf.setTextColor(...secondaryColor);
  pdf.text("Order Receipt", 15, 28);

  // Company info (top right)
  pdf.setFontSize(8);
  pdf.setTextColor(...textColor);
  pdf.setFont("helvetica", "normal");
  pdf.text(`${companyEmail}`, pageWidth - 60, 20);
  pdf.text(`${companyPhone}`, pageWidth - 60, 25);

  // Order info section
  yPosition = 50;
  pdf.setTextColor(...textColor);
  pdf.setFontSize(12);
  pdf.setFont("helvetica", "bold");
  pdf.text("Order Details", 15, yPosition);

  yPosition += 10;
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");

  const orderDate = new Date().toLocaleDateString();
  const orderTime = new Date().toLocaleTimeString();

  pdf.text(`Invoice #: ${invoiceNumber}`, 15, yPosition);
  yPosition += 6;
  pdf.text(`Date: ${orderDate}`, 15, yPosition);
  yPosition += 6;
  pdf.text(`Time: ${orderTime}`, 15, yPosition);

  // Customer info
  if (customerName || customerPhone) {
    yPosition += 12;
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...textColor);
    pdf.text("Customer Information", 15, yPosition);

    yPosition += 8;
    pdf.setFontSize(9);
    pdf.setFont("helvetica", "normal");

    if (customerName) {
      pdf.text(`Name: ${customerName}`, 15, yPosition);
      yPosition += 6;
    }
    if (customerPhone) {
      pdf.text(`Phone: ${customerPhone}`, 15, yPosition);
      yPosition += 6;
    }
  }

  // Game items table
  yPosition += 10;

  pdf.setFillColor(...secondaryColor);
  pdf.rect(15, yPosition - 5, pageWidth - 30, 8, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);

  const headers = ["Game Name", "ID", "Size", "Qty"];
  const columnWidths = [85, 40, 25, 20];
  let xPosition = 15;

  headers.forEach((header, index) => {
    pdf.text(header, xPosition, yPosition);
    xPosition += columnWidths[index];
  });

  yPosition += 8;
  pdf.setTextColor(...textColor);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);

  items.forEach((item, index) => {
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = 20;
    }

    xPosition = 15;

    if (index % 2 === 0) {
      pdf.setFillColor(245, 245, 245);
      pdf.rect(15, yPosition - 4, pageWidth - 30, 6, "F");
    }

    pdf.setTextColor(...textColor);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);

    const gameName = item.title.length > 55 ? item.title.substring(0, 52) + "..." : item.title;
    pdf.text(gameName, xPosition, yPosition);
    xPosition += columnWidths[0];

    pdf.text(item.id, xPosition, yPosition);
    xPosition += columnWidths[1];

    pdf.text(item.size, xPosition, yPosition);
    xPosition += columnWidths[2];

    pdf.text(item.quantity.toString(), xPosition, yPosition);

    yPosition += 6.5;
  });

  // Totals section
  yPosition += 5;
  pdf.setDrawColor(...primaryColor);
  pdf.setLineWidth(0.5);
  pdf.line(15, yPosition, pageWidth - 15, yPosition);

  yPosition += 8;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(...textColor);

  const summaryX = pageWidth - 80;
  pdf.text(`Total Games: ${items.reduce((sum, item) => sum + item.quantity, 0)}`, summaryX, yPosition);
  yPosition += 6;
  pdf.setFont("helvetica", "bold");
  pdf.text(`Total Size: ${totalSize}`, summaryX, yPosition);

  // Footer
  pdf.setTextColor(150, 150, 150);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  const footerLines = pdf.splitTextToSize(footerText, pageWidth - 30);
  pdf.text(footerLines, 15, pageHeight - 10);

  pdf.save(`${companyName}_Order_${invoiceNumber}.pdf`);

  generateTextFile(items, invoiceNumber, config);
};

const generateTextFile = (
  items: CartItem[],
  orderId: string,
  config: PDFConfig
): void => {
  const {
    companyName = "PIXEL PC",
    companyEmail = "pixelpc@gmail.com",
    companyPhone = "01559665337",
    customerName = "",
    customerPhone = "",
  } = config;

  const orderDate = new Date().toLocaleDateString();
  const orderTime = new Date().toLocaleTimeString();

  let textContent = `${companyName} - ORDER RECEIPT\n`;
  textContent += "=" + "=".repeat(60) + "\n\n";
  textContent += `Invoice #: ${orderId}\n`;
  textContent += `Date: ${orderDate}\n`;
  textContent += `Time: ${orderTime}\n`;
  textContent += `Store Email: ${companyEmail}\n`;
  textContent += `Store Phone: ${companyPhone}\n\n`;

  if (customerName || customerPhone) {
    textContent += "CUSTOMER INFORMATION:\n";
    textContent += "-" + "-".repeat(60) + "\n";
    if (customerName) textContent += `Name: ${customerName}\n`;
    if (customerPhone) textContent += `Phone: ${customerPhone}\n`;
    textContent += "\n";
  }

  textContent += "GAMES:\n";
  textContent += "-" + "-".repeat(60) + "\n";
  textContent += "Game Name                              | ID                | Qty\n";
  textContent += "-" + "-".repeat(60) + "\n";

  items.forEach((item) => {
    const nameDisplay = item.title.length > 38 ? item.title.substring(0, 35) + "..." : item.title;
    textContent += `${nameDisplay.padEnd(38)} | ${item.id.padEnd(17)} | ${item.quantity}\n`;
  });

  textContent += "-" + "-".repeat(60) + "\n";
  textContent += `Total Items: ${items.reduce((sum, item) => sum + item.quantity, 0)}\n`;
  textContent += "=" + "=".repeat(60) + "\n";
  textContent += "Thank you for your order!\n";

  const element = document.createElement("a");
  element.setAttribute("href", `data:text/plain;charset=utf-8,${encodeURIComponent(textContent)}`);
  element.setAttribute("download", `${companyName}_Order_${orderId}.txt`);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
