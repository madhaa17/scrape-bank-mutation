/**
 * Download utilities for exporting scraped data
 */

/**
 * Download data as CSV
 */
export function downloadCSV(data, filename = 'transactions.csv') {
  if (!data || !Array.isArray(data) || data.length === 0) {
    alert('No data to download');
    return;
  }

  // Convert array of arrays to CSV
  const csvContent = data
    .map(row => {
      // Escape cells that contain commas, quotes, or newlines
      return row.map(cell => {
        const cellStr = String(cell || '');
        if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
          return `"${cellStr.replace(/"/g, '""')}"`;
        }
        return cellStr;
      }).join(',');
    })
    .join('\n');

  // Add BOM for Excel UTF-8 support
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Download data as JSON
 */
export function downloadJSON(data, filename = 'transactions.json') {
  if (!data || !Array.isArray(data) || data.length === 0) {
    alert('No data to download');
    return;
  }

  // Convert array of arrays to array of objects (if first row is header)
  let jsonData = data;
  
  // If first row looks like headers, convert to objects
  if (data.length > 1) {
    const firstRow = data[0];
    const isHeader = firstRow.some(cell => {
      const cellStr = String(cell || '').toLowerCase();
      return cellStr.includes('tanggal') || 
             cellStr.includes('keterangan') || 
             cellStr.includes('debit') || 
             cellStr.includes('kredit') ||
             cellStr.includes('saldo') ||
             cellStr.includes('no');
    });

    if (isHeader) {
      const headers = firstRow.map(h => h || `Column${firstRow.indexOf(h)}`);
      jsonData = data.slice(1).map(row => {
        const obj = {};
        headers.forEach((header, idx) => {
          obj[header] = row[idx] || '';
        });
        return obj;
      });
    } else {
      // No headers, use array of arrays
      jsonData = data;
    }
  }

  const jsonContent = JSON.stringify(jsonData, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Download data as Excel (XLSX) using SheetJS library
 */
export async function downloadExcel(data, filename = 'transactions.xlsx') {
  if (!data || !Array.isArray(data) || data.length === 0) {
    alert('No data to download');
    return;
  }

  try {
    // Import xlsx library
    const XLSX = await import('xlsx');
    
    // Create workbook
    const wb = XLSX.utils.book_new();
    
    // Convert array of arrays to worksheet
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Transactions');
    
    // Write file
    XLSX.writeFile(wb, filename);
  } catch (e) {
    console.error('Error downloading Excel:', e);
    // Fallback to manual Excel method
    downloadExcelManual(data, filename);
  }
}

/**
 * Download data as Excel using manual HTML table method (no library needed)
 */
export function downloadExcelManual(data, filename = 'transactions.xlsx') {
  if (!data || !Array.isArray(data) || data.length === 0) {
    alert('No data to download');
    return;
  }

  // Create HTML table
  let html = '<table>';
  data.forEach(row => {
    html += '<tr>';
    row.forEach(cell => {
      html += `<td>${String(cell || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</td>`;
    });
    html += '</tr>';
  });
  html += '</table>';

  // Create Excel file content
  const excelContent = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>Transactions</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
      </head>
      <body>
        ${html}
      </body>
    </html>
  `;

  const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

