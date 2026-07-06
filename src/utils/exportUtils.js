export const exportToCSV = (data, filename) => {
    if (!data || !data.length) {
        return;
    }

    const headers = Object.keys(data[0]);
    
    // Create CSV rows
    const csvRows = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => {
                let cellData = row[header];
                if (cellData === null || cellData === undefined) {
                    cellData = '';
                }
                // Handle strings with commas, quotes or newlines
                if (typeof cellData === 'string' && (cellData.includes(',') || cellData.includes('"') || cellData.includes('\n'))) {
                    cellData = `"${cellData.replace(/"/g, '""')}"`;
                }
                return cellData;
            }).join(',')
        )
    ];

    const csvString = csvRows.join('\n');
    
    // Create a Blob from the CSV string
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    
    // Create a link element, use it to download the blob, and then remove it
    if (navigator.msSaveBlob) { // IE 10+
        navigator.msSaveBlob(blob, filename);
    } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};
