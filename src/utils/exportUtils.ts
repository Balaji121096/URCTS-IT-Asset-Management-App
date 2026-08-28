import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToExcel = (data: any[], fileName: string, sheetName: string = 'Sheet1') => {
  try {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, `${fileName}_${new Date().toISOString().split('T')[0]}.xlsx`);
  } catch (error) {
    console.error('Failed to export Excel:', error);
    alert('Error exporting to Excel. Please check console.');
  }
};

export const exportToPDF = (
  title: string,
  headers: string[],
  rows: (string | number)[][],
  fileName: string
) => {
  try {
    const doc = new jsPDF('landscape');
    
    // Title & Header
    doc.setFontSize(18);
    doc.setTextColor(30, 58, 138); // Brand blue
    doc.text('URCTS PVT LTD - IT Asset Management', 14, 15);
    
    doc.setFontSize(13);
    doc.setTextColor(100);
    doc.text(title, 14, 23);
    
    doc.setFontSize(9);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 29);

    // Auto Table
    autoTable(doc, {
      startY: 33,
      head: [headers],
      body: rows,
      theme: 'grid',
      headStyles: {
        fillColor: [30, 58, 138],
        textColor: 255,
        fontSize: 9,
        fontStyle: 'bold'
      },
      bodyStyles: {
        fontSize: 8,
        textColor: 40
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250]
      }
    });

    doc.save(`${fileName}_${new Date().toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('Failed to export PDF:', error);
    alert('Error exporting to PDF.');
  }
};

export const printReport = (title: string, headers: string[], rows: (string | number)[][]) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const tableHeaderHtml = headers.map(h => `<th style="border: 1px solid #cbd5e1; padding: 8px; background-color: #1e3a8a; color: white; text-align: left;">${h}</th>`).join('');
  const tableRowsHtml = rows.map(r => 
    `<tr>${r.map(cell => `<td style="border: 1px solid #cbd5e1; padding: 6px; font-size: 13px;">${cell}</td>`).join('')}</tr>`
  ).join('');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title} - URCTS PVT LTD</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #1e293b; }
        h1 { color: #1e3a8a; font-size: 22px; margin-bottom: 2px; }
        h2 { color: #475569; font-size: 16px; margin-top: 0; margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        .meta { font-size: 12px; color: #64748b; margin-bottom: 20px; }
        @media print {
          button { display: none; }
        }
      </style>
    </head>
    <body>
      <h1>URCTS PVT LTD</h1>
      <h2>${title}</h2>
      <div class="meta">Generated: ${new Date().toLocaleString()}</div>
      <button onclick="window.print()" style="padding: 8px 16px; background-color: #0284c7; color: white; border: none; border-radius: 4px; cursor: pointer; margin-bottom: 15px;">Print Document</button>
      <table>
        <thead><tr>${tableHeaderHtml}</tr></thead>
        <tbody>${tableRowsHtml}</tbody>
      </table>
    </body>
    </html>
  `);
  printWindow.document.close();
};
