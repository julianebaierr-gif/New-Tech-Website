# Two screenshot-style images per article: 'cover' (top of article, cards, social) and 'inline' (inside a section).
# Every value shown is written here by hand and matches the article text.
Y = (255, 242, 204)     # light yellow fill
R = (255, 199, 206)     # Excel "Light Red Fill"
RT = (156, 0, 6)        # dark red text
G = (198, 239, 206)
GT = (0, 97, 0)

SPEC = {}

# ---------------------------------------------------------------- Excel & Sheets
SPEC['how-to-remove-duplicates-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Customers.xlsx', 'tab': 'Home', 'ribbon_hl': 'Styles', 'namebox': 'C2', 'formula': 'lena@northwind.co',
              'cols': [70, 130, 190, 100], 'rows': [['ID', 'Name', 'Email', 'Joined'], ['1041', 'Lena Park', 'lena@northwind.co', '03/02/2026'], ['1042', 'Omar Ali', 'omar.ali@mailbox.com', '03/05/2026'],
              ['1043', 'Lena Park', 'lena@northwind.co', '03/09/2026'], ['1044', 'Priya Nair', 'priya.n@fastmail.com', '03/11/2026'], ['1045', 'Omar Ali', 'omar.ali@mailbox.com', '03/14/2026'], ['1046', 'Tom Reed', 'tom.reed@post.net', '03/20/2026']],
              'sel': (1, 2, 6, 2), 'fills': {(1, 2): R, (3, 2): R, (2, 2): R, (5, 2): R}, 'fonts': {(1, 2): RT, (3, 2): RT, (2, 2): RT, (5, 2): RT}, 'align': {0: 'l', 3: 'r'}, 'sheets': ['Customers']},
    'alt': 'Excel sheet with duplicate email addresses highlighted in light red by conditional formatting',
    'inline': {'after': 'method-2-remove-duplicates-tool', 'caption': 'Data > Remove Duplicates with only the ID and Email columns ticked: rows count as duplicates only when both match.',
               'spec': {'type': 'dialog', 'title': 'Remove Duplicates', 'width': 470, 'items': [('text', 'To delete duplicate values, select one or more columns that contain duplicates.'), ('buttons', ['Select All', 'Unselect All'], -1),
                        ('check', 'My data has headers', True), ('label', 'Columns'), ('list', [('ID', False), ('Name', False), ('Email', True), ('Joined', False)], -1), ('buttons', ['OK', 'Cancel'], 0)]},
               'alt': 'Excel Remove Duplicates dialog with My data has headers ticked and only the Email column selected'},
}

SPEC['excel-drop-down-list'] = {
    'cover': {'type': 'sheet', 'file': 'Project tracker.xlsx', 'tab': 'Data', 'ribbon': ['Get Data', 'Queries', 'Sort & Filter', 'Data Tools', 'Forecast', 'Outline'], 'namebox': 'C4', 'formula': 'In Progress',
              'cols': [60, 190, 120, 110], 'rows': [['Task', 'Description', 'Status', 'Owner'], ['T-01', 'Update price list', 'Done', 'Sam'], ['T-02', 'Check supplier invoices', 'In Progress', 'Ana'], ['T-03', 'Prepare Q1 report', 'In Progress', 'Raj'], ['T-04', 'Archive old orders', 'Not started', 'Sam']],
              'sel': (3, 2), 'dropdown': {'cell': (3, 2), 'items': ['Not started', 'In Progress', 'On Hold', 'Done'], 'hi': 1}, 'align': {0: 'l'}, 'extra_rows': 5, 'sheets': ['Tasks', 'Lookups']},
    'alt': 'Excel cell with an open drop-down list showing Not started, In Progress, On Hold and Done',
    'inline': {'after': 'creating-basic-data-validation-list', 'caption': 'Data > Data Validation: set Allow to List and point Source at the list of allowed values.',
               'spec': {'type': 'dialog', 'title': 'Data Validation', 'width': 470, 'items': [('tabs', ['Settings', 'Input Message', 'Error Alert'], 0), ('label', 'Validation criteria'), ('select', 'Allow:', 'List'),
                        ('check', 'Ignore blank', True), ('check', 'In-cell dropdown', True), ('field', 'Source:', '=Lookups!$A$2:$A$5'), ('sep',), ('buttons', ['Clear All', 'OK', 'Cancel'], 1)]},
               'alt': 'Excel Data Validation dialog with Allow set to List and Source set to a range on the Lookups sheet'},
}

SPEC['how-to-add-bullet-points-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Meeting notes.xlsx', 'tab': 'Home', 'namebox': 'B2', 'formula': '• Confirm budget',
              'cols': [110, 260, 90], 'rows': [['Topic', 'Actions', 'Owner'], ['Launch', '• Confirm budget', 'Mia'], ['', '• Book venue', 'Mia'], ['Website', '• Fix contact form', 'Dev'], ['', '• Update pricing page', 'Dev'], ['Support', '• Hire one more agent', 'Ola']],
              'sel': (1, 1), 'sheets': ['Notes']},
    'alt': 'Excel column of action items each starting with a round bullet point',
    'inline': {'after': 'custom-number-formatting', 'caption': 'Format Cells > Number > Custom with the format • @ adds a bullet in front of any text typed in the cell.',
               'spec': {'type': 'dialog', 'title': 'Format Cells', 'width': 500, 'items': [('tabs', ['Number', 'Alignment', 'Font', 'Border', 'Fill', 'Protection'], 0), ('label', 'Category:'),
                        ('list', ['General', 'Number', 'Currency', 'Date', 'Text', 'Special', 'Custom'], 6), ('field', 'Type:', '• @'), ('text', 'Sample:  • Confirm budget'), ('buttons', ['OK', 'Cancel'], 0)]},
               'alt': 'Excel Format Cells dialog with the Custom category selected and the type set to a bullet followed by @'},
}

SPEC['how-to-unhide-rows-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Budget 2026.xlsx', 'tab': 'Home', 'ribbon_hl': 'Cells', 'namebox': 'A4', 'formula': 'Rent',
              'cols': [120, 90, 90, 90], 'row_labels': ['3', '4', '7', '8', '9', '10'], 'hidden_after': 1, 'rows': [['Item', 'Jan', 'Feb', 'Mar'], ['Rent', '1,200', '1,200', '1,200'], ['Software', '310', '310', '325'], ['Travel', '540', '0', '220']],
              'sel': (1, 0, 2, 3), 'notes': [(1, 3, 'Rows 5 and 6 are hidden: 4 jumps to 7')], 'sheets': ['Budget']},
    'alt': 'Excel sheet where row numbers jump from 4 to 7 because rows 5 and 6 are hidden',
    'inline': {'after': 'keyboard-shortcuts-windows-and-macos', 'caption': 'Select the rows on both sides of the hidden ones, then press Ctrl + Shift + 9.',
               'spec': {'type': 'keys', 'title': 'Unhide rows in Excel', 'combos': [(['Ctrl', 'Shift', '9'], 'unhide rows (Windows)'), (['Control', 'Shift', '9'], 'unhide rows (Mac)'), (['Ctrl', 'Shift', '0'], 'unhide columns')]},
               'alt': 'Keyboard shortcuts Ctrl + Shift + 9 to unhide rows on Windows and Control + Shift + 9 on Mac'},
}
# rows shown: 3,4 then hidden 5,6 -> fix numbering by custom first_row handling below

SPEC['how-to-use-xlookup'] = {
    'cover': {'type': 'sheet', 'file': 'Products.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'F2', 'formula': '=XLOOKUP(E2, A2:A7, C2:C7, "Not found")',
              'cols': [80, 140, 80, 30, 90, 90], 'rows': [['Code', 'Product', 'Price', '', 'Find code', 'Price'], ['P-101', 'USB-C cable', '9.99', '', 'P-104', '24.50'], ['P-102', 'Wireless mouse', '18.00'], ['P-103', 'Laptop stand', '32.00'], ['P-104', 'Keyboard', '24.50'], ['P-105', 'Webcam', '41.00'], ['P-106', 'Headset', '29.90']],
              'sel': (1, 5), 'fills': {(1, 4): Y, (4, 0): G, (4, 2): G}, 'align': {0: 'l', 4: 'l'}, 'sheets': ['Products']},
    'alt': 'Excel XLOOKUP formula finding the price 24.50 for product code P-104',
    'inline': {'after': 'multiple-criteria', 'caption': 'Two conditions multiplied together: only the row where both region and product match returns 1.',
               'spec': {'type': 'sheet', 'file': 'Sales.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'H2', 'formula': '=XLOOKUP(1, (A2:A7=F2)*(B2:B7=G2), C2:C7, "Not found")',
                        'cols': [80, 100, 80, 24, 24, 80, 100, 80], 'rows': [['Region', 'Product', 'Units', '', '', 'Region', 'Product', 'Units'], ['North', 'Mouse', '120', '', '', 'South', 'Keyboard', '95'], ['North', 'Keyboard', '80'], ['South', 'Mouse', '150'], ['South', 'Keyboard', '95'], ['East', 'Mouse', '60'], ['East', 'Keyboard', '70']],
                        'sel': (1, 7), 'fills': {(4, 0): G, (4, 1): G, (4, 2): G, (1, 5): Y, (1, 6): Y}, 'align': {5: 'l'}, 'sheets': ['Sales']},
               'alt': 'Excel XLOOKUP with two criteria returning 95 units for South and Keyboard'},
}

SPEC['how-to-sort-in-google-sheets'] = {
    'cover': {'type': 'sheet', 'app': 'sheets', 'file': 'Staff list', 'tab': 'Data', 'namebox': 'A1', 'formula': 'Department',
              'cols': [120, 140, 110, 90], 'rows': [['Department', 'Name', 'Hire date', 'Salary'], ['Finance', 'Grace Lee', '2023-04-10', '58,000'], ['Finance', 'Ben Cole', '2021-09-01', '61,500'], ['IT', 'Nina Shah', '2024-01-15', '64,000'], ['IT', 'Leo Grant', '2022-06-20', '67,200'], ['Sales', 'Ivy Moss', '2025-02-03', '49,800'], ['Sales', 'Dan Ruiz', '2020-11-12', '55,000']],
              'sel': (0, 0, 6, 3), 'align': {2: 'l'}, 'sheets': ['Staff']},
    'alt': 'Google Sheets staff list sorted by department and then by hire date',
    'inline': {'after': 'sort-by-multiple-columns', 'caption': 'Advanced range sorting options: tick Data has header row, then add a second sort column.',
               'spec': {'type': 'dialog', 'title': 'Sort range from A1 to D7', 'width': 470, 'accent': (26, 115, 232), 'items': [('check', 'Data has header row', True), ('select', 'Sort by', 'Department     A → Z'),
                        ('select', 'then by', 'Hire date     Z → A'), ('text', '+ Add another sort column'), ('buttons', ['Cancel', 'Sort'], 1)]},
               'alt': 'Google Sheets sort range dialog sorting by Department A to Z and then by Hire date Z to A'},
}

SPEC['how-to-freeze-columns-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Inventory.xlsx', 'tab': 'View', 'ribbon': ['Workbook Views', 'Show', 'Zoom', 'Window'], 'ribbon_hl': 'Window', 'namebox': 'B2', 'formula': '',
              'cols': [90, 90, 90, 90, 90], 'first_row': 1, 'rows': [['SKU', 'Jan', 'Feb', 'Mar', 'Apr'], ['A-100', '42', '38', '51', '47'], ['A-101', '17', '22', '19', '25'], ['A-102', '63', '58', '70', '66'], ['A-103', '8', '11', '9', '14']],
              'sel': (1, 1), 'notes': [(0, 4, 'Click B2, then View > Freeze Panes')], 'fills': {('row', 0): (242, 242, 242)}, 'align': {0: 'l'}, 'sheets': ['Stock']},
    'alt': 'Excel sheet with cell B2 selected before using Freeze Panes to lock row 1 and column A',
    'inline': {'after': 'three-freeze-commands', 'caption': 'The keys are pressed one after another, not together.',
               'spec': {'type': 'keys', 'title': 'Freeze Panes from the keyboard (Windows)', 'combos': [(['Alt', 'W', 'F', 'F'], 'Freeze Panes'), (['Alt', 'W', 'F', 'R'], 'Freeze Top Row'), (['Alt', 'W', 'F', 'C'], 'Freeze First Column')]},
               'alt': 'Excel key tip sequences Alt W F F, Alt W F R and Alt W F C for the three freeze commands'},
}

SPEC['find-and-replace-in-excel'] = {
    'cover': {'type': 'dialog', 'title': 'Find and Replace', 'width': 520, 'items': [('tabs', ['Find', 'Replace'], 1), ('field', 'Find what:', 'Ltd'), ('field', 'Replace with:', 'Limited'),
              ('select', 'Within:', 'Sheet'), ('check', 'Match case', True), ('check', 'Match entire cell contents', False), ('buttons', ['Replace All', 'Replace', 'Find All', 'Find Next'], 0)]},
    'alt': 'Excel Find and Replace dialog replacing Ltd with Limited with Match case ticked',
    'inline': {'after': 'wildcards', 'caption': 'A tilde before the asterisk makes Excel look for a real * instead of using it as a wildcard.',
               'spec': {'type': 'dialog', 'title': 'Find and Replace', 'width': 520, 'items': [('tabs', ['Find', 'Replace'], 0), ('field', 'Find what:', '~*'), ('select', 'Look in:', 'Values'),
                        ('list', ['Book1.xlsx   Sheet1   $B$4   Model X*', 'Book1.xlsx   Sheet1   $B$9   *Discontinued'], 0), ('text', '2 cell(s) found'), ('buttons', ['Find All', 'Find Next', 'Close'], 0)]},
               'alt': 'Excel Find dialog searching for a literal asterisk with ~* and listing two matching cells'},
}

SPEC['spill-error-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Regions.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'D2', 'formula': '=UNIQUE(A2:A9)',
              'cols': [100, 90, 30, 110, 60], 'rows': [['Region', 'Sales', '', 'Regions', ''], ['North', '1,200', '', '#SPILL!'], ['South', '980', '', ''], ['North', '1,450', '', ''], ['East', '760', '', 'Total'], ['South', '1,100'], ['West', '890'], ['East', '640'], ['West', '1,020']],
              'sel': (1, 3), 'fills': {(1, 3): (255, 235, 230), (4, 3): Y}, 'fonts': {(1, 3): (192, 0, 0)}, 'notes': [(4, 3, 'This cell blocks the spill range')], 'align': {0: 'l'}, 'extra_rows': 0, 'sheets': ['Sales']},
    'alt': 'Excel UNIQUE formula showing a #SPILL! error because a cell below it is not empty',
    'inline': {'after': 'spill-range-not-blank', 'caption': 'After deleting the text in D5, the four unique regions spill into D2:D5.',
               'spec': {'type': 'sheet', 'file': 'Regions.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'D2', 'formula': '=UNIQUE(A2:A9)',
                        'cols': [100, 90, 30, 110], 'rows': [['Region', 'Sales', '', 'Regions'], ['North', '1,200', '', 'North'], ['South', '980', '', 'South'], ['North', '1,450', '', 'East'], ['East', '760', '', 'West'], ['South', '1,100'], ['West', '890'], ['East', '640'], ['West', '1,020']],
                        'sel': (1, 3, 4, 3), 'align': {0: 'l'}, 'extra_rows': 0, 'sheets': ['Sales']},
               'alt': 'Excel UNIQUE formula spilling North, South, East and West into four cells'},
}

SPEC['how-to-remove-blank-rows-in-excel'] = {
    'cover': {'type': 'sheet', 'file': 'Export_orders.xlsx', 'tab': 'Data', 'ribbon': ['Get Data', 'Queries', 'Sort & Filter', 'Data Tools', 'Outline'], 'ribbon_hl': 'Sort & Filter', 'namebox': 'A3', 'formula': '',
              'cols': [90, 130, 90, 110], 'rows': [['Order', 'Customer', 'Amount', 'Phone'], ['5001', 'Northwind', '420.00', '555-0142'], ['', '', '', ''], ['5002', 'Contoso', '180.50', ''], ['', '', '', ''], ['5003', 'Fabrikam', '960.00', '555-0177'], ['', '', '', ''], ['5004', 'Litware', '75.25', '555-0103']],
              'fills': {('row', 2): (253, 233, 217), ('row', 4): (253, 233, 217), ('row', 6): (253, 233, 217)}, 'sel': (2, 0, 2, 3), 'notes': [(3, 3, 'Empty phone, but not a blank row')], 'align': {0: 'l', 3: 'l'}, 'extra_rows': 0, 'sheets': ['Orders']},
    'alt': 'Excel export with completely empty rows shaded between orders, and one order with an empty phone cell',
    'inline': {'after': 'helper-column', 'caption': 'COUNTA in a helper column: 0 means every cell in the row is empty, so only those rows are deleted.',
               'spec': {'type': 'sheet', 'file': 'Export_orders.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'E2', 'formula': '=COUNTA(A2:D2)',
                        'cols': [80, 120, 90, 100, 80], 'rows': [['Order', 'Customer', 'Amount', 'Phone', 'Filled'], ['5001', 'Northwind', '420.00', '555-0142', '4'], ['', '', '', '', '0'], ['5002', 'Contoso', '180.50', '', '3'], ['', '', '', '', '0'], ['5003', 'Fabrikam', '960.00', '555-0177', '4']],
                        'sel': (1, 4, 5, 4), 'fills': {(2, 4): R, (4, 4): R}, 'fonts': {(2, 4): RT, (4, 4): RT}, 'align': {0: 'l', 3: 'l'}, 'extra_rows': 1, 'sheets': ['Orders']},
               'alt': 'Excel helper column with COUNTA showing 0 for empty rows and 3 for a row with one blank cell'},
}

SPEC['insert-row-shortcut-excel'] = {
    'cover': {'type': 'keys', 'title': 'Insert a row in Excel (Windows)', 'combos': [(['Shift', 'Space'], 'select the row'), (['Ctrl', 'Shift', '+'], 'insert a row above')]},
    'alt': 'Keyboard shortcut Shift + Space to select a row followed by Ctrl + Shift + Plus to insert a row above it',
    'inline': {'after': 'insert-multiple-rows', 'caption': 'Five rows selected, so the shortcut inserts five blank rows above row 4.',
               'spec': {'type': 'sheet', 'file': 'Schedule.xlsx', 'tab': 'Home', 'ribbon_hl': 'Cells', 'namebox': 'A4', 'formula': 'Week 3',
                        'cols': [90, 150, 110], 'rows': [['Week', 'Topic', 'Room'], ['Week 1', 'Introduction', 'A-12'], ['Week 2', 'Basics', 'A-12'], ['Week 3', 'Formulas', 'B-04'], ['Week 4', 'Charts', 'B-04'], ['Week 5', 'PivotTables', 'B-04'], ['Week 6', 'Macros', 'C-01'], ['Week 7', 'Review', 'C-01']],
                        'sel': (3, 0, 7, 2), 'extra_rows': 0, 'sheets': ['Course']},
               'alt': 'Excel sheet with five whole rows selected before inserting five new rows'},
}

SPEC['how-to-use-countif'] = {
    'cover': {'type': 'sheet', 'file': 'Orders Q1.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'F2', 'formula': '=COUNTIF(B2:B8, "North")',
              'cols': [80, 90, 90, 24, 120, 80], 'rows': [['Order', 'Region', 'Amount', '', 'Question', 'Answer'], ['1001', 'North', '420', '', 'Orders in North', '3'], ['1002', 'South', '180', '', 'North total', '1,360'], ['1003', 'North', '610', '', 'Orders over 500', '3'],
              ['1004', 'East', '95'], ['1005', 'South', '730'], ['1006', 'North', '330'], ['1007', 'East', '505']],
              'sel': (1, 5), 'fills': {(1, 1): G, (3, 1): G, (6, 1): G}, 'align': {0: 'l', 4: 'l'}, 'extra_rows': 0, 'sheets': ['Orders']},
    'alt': 'Excel COUNTIF formula counting three orders in the North region',
    'inline': {'after': 'sumif-syntax-and-sum-range', 'caption': 'SUMIF adds the Amount for rows where Region is North: 420 + 610 + 330 = 1,360.',
               'spec': {'type': 'sheet', 'file': 'Orders Q1.xlsx', 'tab': 'Formulas', 'ribbon': ['Function Library', 'Defined Names', 'Formula Auditing', 'Calculation'], 'namebox': 'F3', 'formula': '=SUMIF(B2:B8, "North", C2:C8)',
                        'cols': [80, 90, 90, 24, 120, 80], 'rows': [['Order', 'Region', 'Amount', '', 'Question', 'Answer'], ['1001', 'North', '420', '', 'Orders in North', '3'], ['1002', 'South', '180', '', 'North total', '1,360'], ['1003', 'North', '610', '', 'Orders over 500', '3'],
                        ['1004', 'East', '95'], ['1005', 'South', '730'], ['1006', 'North', '330'], ['1007', 'East', '505']],
                        'sel': (2, 5), 'fills': {(1, 2): G, (3, 2): G, (6, 2): G}, 'align': {0: 'l', 4: 'l'}, 'extra_rows': 0, 'sheets': ['Orders']},
               'alt': 'Excel SUMIF formula adding the North amounts to 1,360'},
}

# ---------------------------------------------------------------- Cloud & Linux
SPEC['linux-file-permissions-chmod-chown'] = {
    'cover': {'type': 'terminal', 'title': 'admin@web01: /var/www', 'cwd': '/var/www', 'lines': [('p', 'ls -l'), ('o', 'total 12'), ('o', 'drwxr-xr-x 4 www-data www-data 4096 Dec 21 09:10 html'), ('o', '-rw------- 1 admin    admin     220 Dec 21 09:12 .env'),
              ('o', '-rw-r--r-- 1 admin    admin     812 Dec 21 09:14 deploy.sh'), ('p', 'chmod u+x deploy.sh'), ('p', 'ls -l deploy.sh'), ('o', '-rwxr--r-- 1 admin admin 812 Dec 21 09:14 deploy.sh')]},
    'alt': 'Linux terminal showing ls -l permissions and chmod u+x adding execute permission to a script',
    'inline': {'after': 'using-chown-command', 'caption': 'chown -R hands the web folder to the www-data user and group that Nginx runs as.',
               'spec': {'type': 'terminal', 'title': 'admin@web01: /var/www', 'cwd': '/var/www', 'lines': [('p', 'ls -ld html'), ('o', 'drwxr-xr-x 4 root root 4096 Dec 21 09:10 html'), ('p', 'sudo chown -R www-data:www-data html'),
                        ('p', 'ls -ld html'), ('o', 'drwxr-xr-x 4 www-data www-data 4096 Dec 21 09:10 html')]},
               'alt': 'Linux terminal changing the owner of the html folder from root to www-data with chown'},
}

SPEC['docker-container-architecture'] = {
    'cover': {'type': 'diagram', 'title': 'What runs when you type docker run', 'layers': [('docker CLI', 'docker run -d nginx', (180, 68, 26)), ('dockerd', 'Docker Engine API, images, networks, volumes', (29, 78, 216)),
              ('containerd', 'pulls images, manages container lifecycle', (29, 78, 216)), ('containerd-shim + runc', 'creates namespaces and cgroups, starts the process', (29, 78, 216)), ('Linux kernel', 'namespaces · cgroups v2 · overlay2', (87, 83, 78))]},
    'alt': 'Diagram of the Docker stack from the docker CLI through dockerd, containerd and runc to the Linux kernel',
    'inline': {'after': 'networking-bridge-host-overlay', 'caption': 'On a user-defined bridge network, containers reach each other by name.',
               'spec': {'type': 'terminal', 'title': 'admin@docker01: ~', 'host': 'docker01', 'lines': [('p', 'docker network create internal-app-net'), ('o', '3f1c9a7d2b84e0c6a1f5d9e2b7c4a8f0e6d3b1c9a7f5e2d8b4c6a0f3e1d9b7c5'),
                        ('p', 'docker run -d --name db-server --network internal-app-net postgres:16'), ('o', 'a9e4c2f1b8d7...'), ('p', 'docker ps --format "table {{.Names}}\\t{{.Status}}"'),
                        ('o', 'NAMES       STATUS'), ('o', 'db-server   Up 12 seconds')]},
               'alt': 'Terminal creating a Docker bridge network and starting a PostgreSQL container on it'},
}

SPEC['aws-ec2-instance-types-explained'] = {
    'cover': {'type': 'diagram', 'title': 'Reading an EC2 instance name:  m7g.xlarge', 'layers': [('m  =  family', 'M general purpose · C compute · R memory · T burstable', (180, 68, 26)), ('7  =  generation', 'higher numbers are newer hardware', (29, 78, 216)),
              ('g  =  processor', 'g Graviton (Arm) · i Intel · a AMD', (29, 78, 216)), ('xlarge  =  size', '4 vCPUs and 16 GiB memory for m7g.xlarge', (87, 83, 78))]},
    'alt': 'Diagram explaining the parts of the EC2 instance name m7g.xlarge',
    'inline': {'after': 'aws-cli-inspection', 'caption': 'describe-instance-types filtered to current-generation Arm instances with 4 vCPUs.',
               'spec': {'type': 'terminal', 'title': 'admin@laptop: ~', 'host': 'laptop', 'width': 900, 'lines': [('p', 'aws ec2 describe-instance-types --filters "Name=processor-info.supported-architecture,Values=arm64" \\'),
                        ('o', '  "Name=vcpu-info.default-vcpus,Values=4" --query "InstanceTypes[].[InstanceType,MemoryInfo.SizeInMiB]" --output text'),
                        ('o', 'c7g.xlarge      8192'), ('o', 'm7g.xlarge      16384'), ('o', 'r7g.xlarge      32768'), ('o', 't4g.xlarge      16384')]},
               'alt': 'AWS CLI output listing c7g, m7g, r7g and t4g xlarge instances with their memory'},
}

SPEC['benefits-of-cloud-computing'] = {
    'cover': {'type': 'table', 'title': 'Cost Explorer', 'url': 'console.example-cloud.com/billing/cost-explorer', 'heading': 'Monthly cost by service', 'sub': 'Last 3 months',
              'cols': [('Service', 230, 'l'), ('Oct', 110, 'r'), ('Nov', 110, 'r'), ('Dec', 110, 'r'), ('Change', 120, 'r')],
              'rows': [['Compute (on-demand)', '$1,840', '$1,910', '$1,120', '-41%'], ['Compute (Savings Plan)', '$0', '$0', '$520', 'new'], ['Block storage', '$310', '$305', '$240', '-21%'], ['Data transfer out', '$95', '$188', '$202', '+113%'], ['Snapshots (unused)', '$64', '$71', '$9', '-87%']],
              'hi': 3, 'width': 760},
    'alt': 'Cloud cost report showing compute costs falling after a savings plan and data transfer costs rising',
    'inline': {'after': 'elastic-architecture-autoscaling', 'caption': 'An Auto Scaling group adds instances when load rises and removes them when it falls.',
               'spec': {'type': 'terminal', 'title': 'admin@laptop: ~', 'host': 'laptop', 'lines': [('p', 'aws autoscaling describe-auto-scaling-groups --auto-scaling-group-names my-app-asg \\'),
                        ('o', '  --query "AutoScalingGroups[].[MinSize,DesiredCapacity,MaxSize]" --output text'), ('o', '2       4       10')]},
               'alt': 'AWS CLI output showing an Auto Scaling group with minimum 2, desired 4 and maximum 10 instances'},
}

SPEC['cloud-based-file-storage'] = {
    'cover': {'type': 'diagram', 'title': 'Three kinds of cloud storage', 'layers': [('Block storage  (Amazon EBS)', 'one server, mounted as a disk: /dev/nvme1n1  ->  /data', (29, 78, 216)),
              ('File storage  (Amazon EFS)', 'many servers share one folder over NFS: /mnt/shared', (21, 128, 61)), ('Object storage  (Amazon S3)', 'apps read and write over HTTPS: s3://reports/2026/q4.csv', (180, 68, 26))]},
    'alt': 'Diagram comparing block storage, file storage and object storage with AWS examples',
    'inline': {'after': 'implementation-workflows', 'caption': 'Mounting a shared NFS file system and checking it with df.',
               'spec': {'type': 'terminal', 'title': 'admin@app01: ~', 'host': 'app01', 'lines': [('p', 'sudo apt-get install -y nfs-common'), ('p', 'sudo mkdir -p /mnt/shared_storage'),
                        ('p', 'sudo mount -t nfs4 -o nfsvers=4.1 10.0.1.25:/ /mnt/shared_storage'), ('p', 'df -h /mnt/shared_storage'), ('o', 'Filesystem      Size  Used Avail Use% Mounted on'), ('o', '10.0.1.25:/     8.0E  1.2G  8.0E   1% /mnt/shared_storage')]},
               'alt': 'Linux terminal mounting an NFS share and showing it with df -h'},
}

SPEC['how-to-install-ubuntu'] = {
    'cover': {'type': 'dialog', 'title': 'Ubuntu Server installer', 'width': 620, 'accent': (233, 84, 32), 'items': [('label', 'Guided storage configuration'), ('radio', 'Use an entire disk', True), ('select', 'Disk', '/dev/sda   local disk   100.000G'),
              ('check', 'Set up this disk as an LVM group', True), ('check', 'Encrypt the LVM group with LUKS', False), ('radio', 'Custom storage layout', False), ('buttons', ['Back', 'Done'], 1)]},
    'alt': 'Ubuntu Server installer storage screen with Use an entire disk and Set up this disk as an LVM group selected',
    'inline': {'after': 'netplan-static-ip-configuration', 'caption': 'A static IP in /etc/netplan, applied with sudo netplan apply.',
               'spec': {'type': 'code', 'title': 'nano', 'file': '/etc/netplan/50-cloud-init.yaml', 'lines': ['network:', '  version: 2', '  ethernets:', '    enp3s0:', '      dhcp4: false', '      addresses:', '        - 192.168.1.50/24',
                        '      routes:', '        - to: default', '          via: 192.168.1.1', '      nameservers:', '        addresses: [1.1.1.1, 8.8.8.8]'], 'hl': {6, 9}},
               'alt': 'Netplan YAML file setting a static IP address 192.168.1.50 with gateway 192.168.1.1'},
}

SPEC['what-is-a-linux-device'] = {
    'cover': {'type': 'terminal', 'title': 'admin@srv01: ~', 'host': 'srv01', 'lines': [('p', 'lsblk'), ('o', 'NAME        MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS'), ('o', 'nvme0n1     259:0    0 476.9G  0 disk'),
              ('o', '├─nvme0n1p1 259:1    0     1G  0 part /boot/efi'), ('o', '└─nvme0n1p2 259:2    0 475.9G  0 part /'), ('o', 'sda           8:0    1  29.3G  0 disk'), ('o', '└─sda1        8:1    1  29.3G  0 part /media/usb')]},
    'alt': 'Linux lsblk output listing an NVMe disk with two partitions and a USB drive',
    'inline': {'after': 'dev-directory', 'caption': 'The first letter shows the type: b for block devices, c for character devices.',
               'spec': {'type': 'terminal', 'title': 'admin@srv01: ~', 'host': 'srv01', 'lines': [('p', 'ls -l /dev/nvme0n1 /dev/sda /dev/null /dev/urandom /dev/ttyS0'), ('o', 'crw-rw-rw- 1 root root      1, 3 Dec 21 09:14 /dev/null'),
                        ('o', 'brw-rw---- 1 root disk    259, 0 Dec 21 09:14 /dev/nvme0n1'), ('o', 'brw-rw---- 1 root disk      8, 0 Dec 21 09:14 /dev/sda'), ('o', 'crw-rw----- 1 root dialout  4, 64 Dec 21 09:14 /dev/ttyS0'), ('o', 'crw-rw-rw- 1 root root      1, 9 Dec 21 09:14 /dev/urandom')]},
               'alt': 'ls -l output of device files in /dev showing block and character devices with major and minor numbers'},
}

SPEC['microsoft-defender-for-cloud'] = {
    'cover': {'type': 'table', 'title': 'Microsoft Defender for Cloud', 'rail': ['Overview', 'Getting started', 'Recommendations', 'Attack path analysis', 'Security alerts', 'Inventory', 'Environment settings'], 'rail_sel': 'Recommendations',
              'heading': 'Recommendations', 'sub': 'Secure score 64%', 'cols': [('Recommendation', 330, 'l'), ('Risk', 80, 'l'), ('Resources', 100, 'r')],
              'rows': [['Machines should have vulnerability findings resolved', 'High', '6'], ['Storage accounts should restrict network access', 'High', '3'], ['MFA should be enabled on accounts with owner permissions', 'High', '2'],
                       ['Endpoint protection should be installed on machines', 'Medium', '4'], ['Diagnostic logs in Key Vault should be enabled', 'Low', '1']], 'hi': 0, 'width': 900},
    'alt': 'Defender for Cloud recommendations list with secure score 64 percent and high risk items at the top',
    'inline': {'after': 'architecture-and-deployment', 'caption': 'Registering the security provider and turning on Defender for Servers Plan 2 from the Azure CLI.',
               'spec': {'type': 'terminal', 'style': 'ps', 'title': 'Windows PowerShell', 'prompt': 'PS C:\\> ', 'width': 900, 'lines': [('p', 'az provider register --namespace Microsoft.Security'),
                        ('p', 'az provider show -n Microsoft.Security --query registrationState -o tsv'), ('o', 'Registered'), ('p', 'az security pricing create --name VirtualMachines --tier Standard --subplan P2'),
                        ('p', 'az security pricing show --name VirtualMachines --query "[pricingTier, subPlan]" -o tsv'), ('o', 'Standard'), ('o', 'P2')]},
               'alt': 'Azure CLI commands registering Microsoft.Security and enabling Defender for Servers Plan 2'},
}

# ---------------------------------------------------------------- AI & Dev Tools
SPEC['why-is-chatgpt-so-slow'] = {
    'cover': {'type': 'table', 'title': 'Service status', 'url': 'status.example.com', 'heading': 'Service status (example)', 'sub': 'Check the provider\'s own status page', 'cols': [('Component', 300, 'l'), ('Status', 260, 'l')],
              'rows': [['Chat', 'Degraded performance'], ['API', 'Operational'], ['File uploads', 'Operational'], ['Login', 'Operational']], 'hi': 0, 'heat': {(0, 1): (255, 236, 200)}, 'width': 700},
    'alt': 'Example service status page with chat showing degraded performance while other components are operational',
    'inline': {'after': 'reason-4-context-window-bloat', 'caption': 'A very long thread is sent with every new message; starting a new chat is usually faster.',
               'spec': {'type': 'chat', 'title': 'AI chat  ·  long conversation', 'msgs': [('user', 'Here is the next 400 lines of the log, same as before. What changed?'),
                        ('ai', 'Comparing with the earlier logs in this thread, the timeout now appears after the cache refresh at 09:14...'), ('user', 'Thanks. Starting a new chat for the next file.')]},
               'alt': 'Chat window with a long conversation, illustrating why long threads slow down replies'},
}

SPEC['chatgpt-file-upload-limits'] = {
    'cover': {'type': 'chat', 'title': 'AI chat', 'msgs': [('user', '[sales_2026.csv  ·  CSV  ·  38 MB]\nTotal revenue by region, as a table please.'),
              ('ai', 'I loaded sales_2026.csv (412,000 rows). Revenue by region:\nNorth  $4.21M\nSouth  $3.87M\nEast   $2.95M\nWest   $3.40M')]},
    'alt': 'Chat window with an uploaded CSV file and a short table of revenue by region in the reply',
    'inline': {'after': 'handling-large-documents', 'caption': 'Split a long PDF and upload only the pages you need.',
               'spec': {'type': 'terminal', 'title': 'admin@laptop: ~/docs', 'host': 'laptop', 'cwd': '~/docs', 'lines': [('p', 'pdftk annual-report.pdf cat 40-85 output financials.pdf'), ('p', 'ls -lh *.pdf'),
                        ('o', '-rw-r--r-- 1 admin admin  96M Dec 21 10:02 annual-report.pdf'), ('o', '-rw-r--r-- 1 admin admin 7.4M Dec 21 10:03 financials.pdf')]},
               'alt': 'Terminal using pdftk to extract pages 40 to 85 of a large PDF into a smaller file'},
}

SPEC['what-is-agentic-ai'] = {
    'cover': {'type': 'diagram', 'title': 'The agent loop', 'loop': True, 'layers': [('1. Goal', 'Find unpaid invoices older than 30 days and draft reminders', (124, 58, 237)), ('2. Decide', 'model chooses the next step', (124, 58, 237)),
              ('3. Use a tool', 'query_invoices(status="unpaid", older_than_days=30)', (180, 68, 26)), ('4. Observe', '7 invoices found  ·  repeat until done or a person must approve', (87, 83, 78))]},
    'alt': 'Diagram of the AI agent loop: goal, decide, use a tool, observe, repeat',
    'inline': {'after': 'how-agents-work', 'caption': 'A tool call: the model returns a structured request and the program, not the model, runs it.',
               'spec': {'type': 'code', 'title': 'agent log', 'file': 'run-0142.json', 'lines': ['{', '  "step": 3,', '  "tool": "query_invoices",', '  "arguments": {', '    "status": "unpaid",', '    "older_than_days": 30', '  },',
                        '  "result": { "count": 7, "total": 12480.50 },', '  "next": "draft_reminder_emails",', '  "needs_approval": true', '}'], 'hl': {2, 9}},
               'alt': 'JSON log of an AI agent tool call querying unpaid invoices and waiting for approval'},
}

SPEC['ai-security-posture-management'] = {
    'cover': {'type': 'table', 'title': 'AI inventory', 'url': 'security.example.com/ai-inventory', 'rail': ['Overview', 'AI apps', 'Models', 'Data exposure', 'Policies'], 'rail_sel': 'AI apps', 'accent': (124, 58, 237),
              'heading': 'AI apps found in the last 30 days', 'cols': [('App', 200, 'l'), ('Users', 80, 'r'), ('Status', 140, 'l'), ('Risk', 90, 'l')],
              'rows': [['ChatGPT (business)', '214', 'Approved', 'Low'], ['ChatGPT (personal)', '38', 'Not approved', 'High'], ['Internal HR assistant', '96', 'Approved', 'Medium'], ['Unknown PDF summariser', '12', 'Not approved', 'High']], 'hi': 1, 'width': 860},
    'alt': 'AI inventory dashboard listing approved and unapproved AI apps with user counts and risk levels',
    'inline': {'after': 'pii-protection-and-data-loss-prevention', 'caption': 'Personal data is replaced with placeholders before the prompt leaves the company.',
               'spec': {'type': 'code', 'title': 'prompt gateway', 'file': 'redaction-preview.txt', 'lines': ['# original prompt', 'Draft a reply to Maria Lopez (maria.lopez@clientmail.com),', 'card ending 4421, about her refund.', '',
                        '# sent to the model', 'Draft a reply to <PERSON_1> (<EMAIL_1>),', 'card ending <CARD_1>, about her refund.'], 'hl': {5, 6}},
               'alt': 'Before and after view of a prompt where name, email and card number are replaced by placeholders'},
}

SPEC['tmf620-product-catalog-management-api'] = {
    'cover': {'type': 'code', 'title': 'API client', 'file': 'GET productOffering', 'lines': ['GET /tmf-api/productCatalogManagement/v4/productOffering?lifecycleStatus=Active&fields=id,name', '', 'HTTP/1.1 200 OK', 'X-Total-Count: 2', '', '[',
              '  { "id": "po-ent-broadband-500", "name": "Enterprise Fiber 500Mbps Tier" },', '  { "id": "po-managed-router-addon", "name": "Managed Hardware Router Addon" }', ']'], 'hl': {0}},
    'alt': 'TMF620 API request listing active product offerings with id and name fields',
    'inline': {'after': 'tmf620-resource-modeling', 'caption': 'How the main TMF620 resources relate to each other.',
               'spec': {'type': 'diagram', 'title': 'TMF620 resource hierarchy', 'layers': [('Catalog', '/catalog  ·  one market or sales channel', (124, 58, 237)), ('Category', '/category  ·  groups offerings', (124, 58, 237)),
                        ('Product Offering', '/productOffering  ·  what is sold, with price links', (180, 68, 26)), ('Product Specification', '/productSpecification  ·  what the product technically is', (87, 83, 78))]},
               'alt': 'Diagram of the TMF620 hierarchy from catalog to category to product offering to product specification'},
}

# ---------------------------------------------------------------- Windows & Mac
SPEC['windows-11-pro-vs-home'] = {
    'cover': {'type': 'settings', 'crumb': 'System  >  Activation', 'cards': [('row', 'Windows 11 Home', 'Active'), ('header', 'Upgrade your edition of Windows'), ('button', 'Upgrade in the Microsoft app', 'Get Windows 11 Pro from the Microsoft Store', 'Open Store'),
              ('button', 'Change product key', 'Enter a Windows 11 Pro product key', 'Change')]},
    'alt': 'Windows 11 Settings Activation page with options to upgrade from Home to Pro',
    'inline': {'after': 'remote-desktop-hosting', 'caption': 'The Remote Desktop switch only exists on Pro and higher editions.',
               'spec': {'type': 'settings', 'crumb': 'System  >  Remote Desktop', 'cards': [('toggle', 'Remote Desktop', 'Connect to and use this PC from another device using the Remote Desktop app', True),
                        ('row', 'PC name', 'DESKTOP-7Q2K1'), ('row', 'Remote Desktop port', '3389')]},
               'alt': 'Windows 11 Pro Settings page with Remote Desktop switched on'},
}

SPEC['windows-server-2019-end-of-life'] = {
    'cover': {'type': 'table', 'title': 'Windows Server 2019 lifecycle', 'heading': 'Windows Server 2019 support dates', 'cols': [('Phase', 220, 'l'), ('Start', 170, 'l'), ('End', 170, 'l')],
              'rows': [['Mainstream support', 'November 13, 2018', 'January 9, 2024'], ['Extended support', 'January 10, 2024', 'January 9, 2029']], 'hi': 1, 'width': 640},
    'alt': 'Table of Windows Server 2019 support dates with extended support ending January 9, 2029',
    'inline': {'after': 'ad-domain-controller-migration', 'caption': 'Checking replication before moving the FSMO roles to the new domain controller.',
               'spec': {'type': 'terminal', 'style': 'ps', 'title': 'Administrator: Windows PowerShell', 'prompt': 'PS C:\\> ', 'width': 900, 'lines': [('p', 'repadmin /replsummary'), ('o', 'Source DSA          largest delta    fails/total %   error'),
                        ('o', ' DC-2019             04m:12s          0 /  10    0'), ('o', ' DC-2022             03m:55s          0 /  10    0'),
                        ('p', 'Move-ADDirectoryServerOperationMasterRole -Identity "DC-2022" -OperationMasterRole 0,1,2,3,4'), ('p', 'netdom query fsmo'), ('o', 'Schema master               DC-2022.corp.example.com'), ('o', 'The command completed successfully.')]},
               'alt': 'PowerShell showing healthy replication and the FSMO roles moved to the new DC-2022 server'},
}

SPEC['how-to-factory-reset-hp-laptop'] = {
    'cover': {'type': 'settings', 'crumb': 'System  >  Recovery', 'cards': [('header', 'Recovery options'), ('button', 'Reset this PC', 'Choose to keep or remove your personal files, then reinstall Windows', 'Reset PC'),
              ('button', 'Advanced startup', 'Restart from a device or disc, change firmware settings', 'Restart now')]},
    'alt': 'Windows 11 Settings Recovery page with the Reset PC button',
    'inline': {'after': 'operational-methods-for-windows-11-and-10', 'caption': 'Remove everything returns the laptop to a fresh state; Keep my files keeps documents but removes apps.',
               'spec': {'type': 'dialog', 'title': 'Reset this PC', 'width': 540, 'items': [('label', 'Choose an option'), ('radio', 'Keep my files (removes apps and settings)', False),
                        ('radio', 'Remove everything (files, apps and settings)', True), ('sep',), ('label', 'How would you like to reinstall Windows?'), ('radio', 'Cloud download', True), ('radio', 'Local reinstall', False), ('buttons', ['Cancel'], -1)]},
               'alt': 'Windows Reset this PC window with Remove everything and Cloud download selected'},
}

SPEC['cloud-download-vs-local-reinstall'] = {
    'cover': {'type': 'dialog', 'title': 'Reset this PC', 'width': 560, 'items': [('label', 'How would you like to reinstall Windows?'), ('radio', 'Cloud download  -  Download and reinstall Windows', True), ('text', 'Can use more than 4 GB of data'),
              ('radio', 'Local reinstall  -  Reinstall Windows from this device', False), ('buttons', ['Back', 'Cancel'], -1)]},
    'alt': 'Windows Reset this PC screen asking to choose Cloud download or Local reinstall',
    'inline': {'after': 'operational-execution', 'caption': 'Check and repair the component store that Local reinstall depends on.',
               'spec': {'type': 'terminal', 'style': 'ps', 'title': 'Administrator: Windows PowerShell', 'prompt': 'PS C:\\> ', 'lines': [('p', 'DISM /Online /Cleanup-Image /ScanHealth'), ('o', 'Deployment Image Servicing and Management tool'),
                        ('o', '[==========================100.0%==========================]'), ('o', 'The component store is repairable.'), ('p', 'DISM /Online /Cleanup-Image /RestoreHealth'), ('o', 'The restore operation completed successfully.')]},
               'alt': 'DISM ScanHealth finding a repairable component store and RestoreHealth fixing it'},
}

SPEC['how-to-screenshot-on-dell'] = {
    'cover': {'type': 'keys', 'title': 'Screenshot shortcuts on a Dell laptop', 'combos': [(['Windows', 'PrtScn'], 'save full screen'), (['Windows', 'Shift', 'S'], 'snip part of the screen'), (['Fn', 'PrtScn'], 'if PrtScn shares a key')]},
    'alt': 'Keyboard shortcuts Windows + PrtScn, Windows + Shift + S and Fn + PrtScn for screenshots on a Dell laptop',
    'inline': {'after': 'windows-11-print-screen-setting', 'caption': 'This Windows 11 switch decides whether PrtScn opens the Snipping Tool.',
               'spec': {'type': 'settings', 'nav_sel': 'Accessibility', 'crumb': 'Accessibility  >  Keyboard', 'cards': [('toggle', 'Use the Print screen key to open screen capture', 'Press PrtScn to open the Snipping Tool', True),
                        ('toggle', 'Sticky keys', 'Press one key at a time for keyboard shortcuts', False), ('toggle', 'Filter keys', 'Ignore brief or repeated keystrokes', False)]},
               'alt': 'Windows 11 Accessibility Keyboard settings with Use the Print screen key to open screen capture turned on'},
}

SPEC['what-is-a-task-manager'] = {
    'cover': {'type': 'table', 'title': 'Task Manager', 'rail': ['Processes', 'Performance', 'App history', 'Startup apps', 'Users', 'Details', 'Services'], 'rail_sel': 'Processes', 'heading': 'Processes',
              'cols': [('Name', 230, 'l'), ('CPU', 80, 'r'), ('Memory', 110, 'r'), ('Disk', 100, 'r')],
              'rows': [['Google Chrome (14)', '23.4%', '1,842.6 MB', '0.4 MB/s'], ['Microsoft Excel', '6.1%', '412.3 MB', '0.1 MB/s'], ['Antimalware Service Executable', '3.2%', '188.9 MB', '1.2 MB/s'], ['Microsoft Teams', '1.8%', '506.0 MB', '0 MB/s'], ['Windows Explorer', '0.9%', '96.4 MB', '0 MB/s']],
              'hi': 0, 'heat': {(0, 1): (255, 228, 196), (0, 2): (255, 228, 196)}, 'width': 820},
    'alt': 'Windows Task Manager Processes page with Chrome using the most CPU and memory',
    'inline': {'after': 'startup-apps', 'caption': 'Startup apps: right-click a program and choose Disable to stop it starting with Windows.',
               'spec': {'type': 'table', 'title': 'Task Manager', 'rail': ['Processes', 'Performance', 'App history', 'Startup apps', 'Users', 'Details', 'Services'], 'rail_sel': 'Startup apps', 'heading': 'Startup apps',
                        'cols': [('Name', 220, 'l'), ('Publisher', 170, 'l'), ('Status', 90, 'l'), ('Startup impact', 120, 'l')],
                        'rows': [['Spotify', 'Spotify AB', 'Enabled', 'High'], ['Microsoft OneDrive', 'Microsoft Corporation', 'Enabled', 'High'], ['Steam Client', 'Valve Corporation', 'Disabled', 'Not measured'], ['Realtek Audio', 'Realtek', 'Enabled', 'Low']], 'hi': 0, 'width': 860},
               'alt': 'Task Manager Startup apps page listing programs with their startup impact'},
}

SPEC['how-to-check-pc-specs'] = {
    'cover': {'type': 'settings', 'crumb': 'System  >  About', 'cards': [('header', 'Device specifications'), ('kv', [('Device name', 'DESKTOP-7Q2K1'), ('Processor', 'Intel(R) Core(TM) i5-1235U   1.30 GHz'), ('Installed RAM', '16.0 GB (15.7 GB usable)'), ('System type', '64-bit operating system, x64-based processor')]),
              ('header', 'Windows specifications'), ('kv', [('Edition', 'Windows 11 Home'), ('Version', '24H2')])]},
    'alt': 'Windows 11 Settings About page showing processor, installed RAM and Windows edition',
    'inline': {'after': 'commands', 'caption': 'PowerShell lists each RAM stick with its size and speed.',
               'spec': {'type': 'terminal', 'style': 'ps', 'title': 'Windows PowerShell', 'lines': [('p', 'Get-CimInstance Win32_PhysicalMemory | Select-Object Manufacturer, @{n="GB";e={$_.Capacity/1GB}}, Speed'), ('o', ''),
                        ('o', 'Manufacturer GB Speed'), ('o', '------------ -- -----'), ('o', 'Samsung       8  3200'), ('o', 'Samsung       8  3200'), ('p', 'Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer, Product'), ('o', 'Manufacturer  Product'), ('o', 'HP            8A3E')]},
               'alt': 'PowerShell output listing two 8 GB RAM sticks at 3200 MT/s and the motherboard model'},
}

SPEC['em-dash-on-mac'] = {
    'cover': {'type': 'keys', 'title': 'Dashes on a Mac keyboard', 'combos': [(['Option', 'Shift', '-'], '—  em dash'), (['Option', '-'], '–  en dash'), (['-'], '-  hyphen')]},
    'alt': 'Mac keyboard shortcuts Option + Shift + Hyphen for an em dash and Option + Hyphen for an en dash',
    'inline': {'after': 'macos-text-replacements-automation', 'caption': 'A text replacement turns two hyphens into an em dash in most Mac apps.',
               'spec': {'type': 'table', 'title': 'Keyboard', 'heading': 'Text Replacements', 'cols': [('Replace', 200, 'l'), ('With', 200, 'l')],
                        'rows': [['--', '—'], ['omw', 'On my way!'], ['->', '→']], 'hi': 0, 'width': 520},
               'alt': 'macOS Text Replacements list replacing two hyphens with an em dash'},
}

SPEC['how-to-clean-keyboard-keys'] = {
    'cover': {'type': 'diagram', 'title': 'Cleaning a keyboard in five steps', 'layers': [
        ('1.  Power off', 'unplug USB, switch off wireless, shut down the laptop', (180, 68, 26)),
        ('2.  Shake out loose debris', 'upside down, tap the back gently', (29, 78, 216)),
        ('3.  Compressed air', 'short bursts between rows, can kept upright', (21, 128, 61)),
        ('4.  Wipe with 70% isopropyl alcohol', 'lint-free cloth, damp not wet, swab the edges', (124, 58, 237)),
        ('5.  Let it dry', 'a few minutes for alcohol, overnight for washed keycaps', (100, 116, 139))], 'width': 860},
    'alt': 'Five steps to clean a keyboard: power off, shake out debris, compressed air, wipe with isopropyl alcohol, let it dry',
    'inline': {'after': 'what-not-to-use', 'caption': 'What is safe on a keyboard and what is not.',
               'spec': {'type': 'table', 'title': 'Keyboard cleaning', 'heading': 'Safe or avoid', 'cols': [('Product', 250, 'l'), ('Keyboard body', 150, 'l'), ('Removed keycaps', 160, 'l')],
                        'rows': [['Compressed air', 'Yes', 'Yes'], ['70% isopropyl alcohol on a cloth', 'Yes', 'Yes'], ['Warm water with dish soap', 'No', 'Yes, then dry'], ['Bleach or ammonia cleaners', 'No', 'No'], ['Dishwasher', 'No', 'No']],
                        'hi': 1, 'width': 640},
               'alt': 'Table showing compressed air and 70% isopropyl alcohol are safe, soapy water only for removed keycaps, and bleach or a dishwasher never'},
}
