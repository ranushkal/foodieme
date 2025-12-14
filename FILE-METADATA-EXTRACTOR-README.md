# File Metadata Extractor

A simple, client-side web application for extracting and analyzing file metadata. No server required!

## Features

### Current Support
- **PDF Files**: Extract comprehensive metadata including:
  - File properties (name, size, type)
  - Document metadata (title, author, subject, creator, producer)
  - Date information (creation date, modification date)
  - PDF-specific data (page count, PDF version)

### Key Capabilities

1. **Multiple File Upload**
   - Upload multiple files at once
   - Drag and drop support
   - Batch processing

2. **Configurable Display**
   - Select/deselect which metadata fields to display
   - 12+ metadata fields available
   - Real-time table updates

3. **Search & Filter**
   - Define criteria for specific metadata fields
   - Highlight files that DON'T match criteria (yellow highlighting)
   - Easy to identify non-compliant files

4. **Data Export**
   - Export to CSV format
   - Export to JSON format
   - Only exports selected fields

5. **Sortable Table**
   - Click any column header to sort
   - Ascending/descending toggle
   - Smart sorting for numbers and dates

6. **Statistics Dashboard**
   - Total files uploaded
   - Files matching criteria
   - Files not matching criteria

## How to Use

### Getting Started

1. **Open the file**: Simply open `file-metadata-extractor.html` in any modern web browser
   - Double-click the file, or
   - Right-click and select "Open with" > your browser

2. **Upload Files**:
   - Click "Choose Files or Drag & Drop" button
   - Or drag PDF files directly onto the upload area
   - Multiple files can be uploaded at once

### Configure Metadata Fields

In the "Metadata Fields" panel:
- Check the boxes for fields you want to see
- Uncheck fields you want to hide
- Table updates automatically

### Search & Filter

To highlight files that DON'T meet certain criteria:

1. Select a field from the dropdown (e.g., "Author")
2. Enter the expected value (e.g., "John Doe")
3. Click "Apply"
4. Files that don't match will be highlighted in yellow

**Example Use Cases:**
- Find PDFs without an author: Field = "Author", Value = "N/A"
- Find PDFs with less than 10 pages: Field = "Page Count", Value = "10" (shows files ≠ 10)
- Find PDFs not created by specific software: Field = "Creator", Value = "Adobe"

### Export Data

- **CSV Export**: Click "Export to CSV" for spreadsheet compatibility
- **JSON Export**: Click "Export to JSON" for programmatic use
- Only selected metadata fields are included in exports

### Clear Data

- Click "Clear All" to remove all uploaded files and start fresh
- Requires confirmation to prevent accidental deletion

## Technical Details

### Technologies Used
- **HTML5**: Structure and file handling
- **CSS3**: Modern, responsive design
- **JavaScript**: Client-side processing
- **PDF.js**: PDF metadata extraction (Mozilla's library)

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- No server or internet required after initial load

### Privacy & Security
- **100% Client-Side**: All processing happens in your browser
- **No Upload**: Files never leave your computer
- **No Server**: No backend server required
- **Offline Capable**: Works without internet (after first load)

## Upcoming Features

The following file types will be supported in future updates:

- **Images**: JPG, PNG, GIF, TIFF (EXIF data, dimensions, camera info)
- **Microsoft Office**: DOCX, XLSX, PPTX (author, created/modified dates, properties)
- **Other Documents**: TXT, RTF, ODT, ODS

## Limitations

### Current Limitations
- **PDF Only**: Currently only supports PDF files
- **Client-Side Processing**: Large files (>50MB) may be slow
- **Browser Memory**: Uploading hundreds of files may use significant memory

### Known Issues
- Very old PDF versions (pre-1.0) may have limited metadata
- Encrypted PDFs may not extract all metadata
- Some PDF metadata fields may be empty if not set during creation

## Tips & Best Practices

1. **Start Small**: Test with a few files first
2. **Field Selection**: Hide unnecessary fields for cleaner view
3. **Sorting**: Use column sorting to organize data
4. **Filter Strategy**: Use "N/A" to find missing metadata
5. **Export Often**: Export data before clearing or closing browser

## Troubleshooting

### Files Not Processing
- Ensure files are valid PDFs
- Check browser console for errors (F12)
- Try smaller files first

### Slow Performance
- Process files in smaller batches
- Close other browser tabs
- Disable unnecessary metadata fields

### Missing Metadata
- Some PDFs don't have metadata set
- Shows as "N/A" in the table
- This is normal and expected

## Examples

### Example 1: Quality Control
Upload all PDFs and filter by Author to ensure all documents have proper attribution.

### Example 2: Version Check
Filter by "PDF Version" to find outdated PDFs that need conversion.

### Example 3: Audit Trail
Export all metadata to CSV for record-keeping and compliance.

### Example 4: Batch Analysis
Upload project PDFs and sort by "Page Count" to identify lengthy documents.

## Support

For issues, suggestions, or contributions, please create an issue in the repository.

---

**No installation required. No dependencies. Just open and use!**
