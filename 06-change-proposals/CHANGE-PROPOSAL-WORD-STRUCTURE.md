# Change Proposal — Word Document Structure (DOCX)

*Generated/modified by AI Kilo Code*

> **Universal template.** Organization names, addresses, legal text, document language and example
> paths are read from `ba-pipeline-instructions.md` (*Project Identity*, *Where Things Are*,
> *Legal and Branding*). Examples below are illustrative only — never copy them into a real
> deliverable.

---

## Instructions for Creating the DOCX Template

This document describes the structure and formatting of the Word (DOCX) document for a
"Change Proposal".

### How to Create the DOCX Template:

1. Open Microsoft Word
2. Create a new document
3. Apply the formatting described below
4. Save it as `CHANGE-PROPOSAL-TEMPLATE.docx`

---

## Document Setup

### Orientation and Margins
- **Orientation**: Portrait
- **Paper size**: A4 (210 × 297 mm)
- **Top margin**: 2.5 cm
- **Bottom margin**: 2.5 cm
- **Left margin**: 2.5 cm
- **Right margin**: 2.5 cm

### Font
- **Default font**: Calibri or Arial
- **Size**: 11 pt
- **Colour**: Black
- **Line spacing**: 1.15

---

## Document Structure

### Page 1: Title Page

```
[Blank line]
[Blank line]
[Blank line]

[Department / Branch from config]
[Client organization from config]
[Street and number]
[Postal code, City]

[Blank lines]
[Blank lines]

Change Proposal — [PROPOSAL NAME]

[Blank lines]

Requirement numbers:
[LIST OF REQUIREMENT NUMBERS]

[Blank lines]
[Blank lines]

Change Proposal created on:
[DD.MM.YYYY]

Prepared by:
[Name and title]

Reviewed by:
[Name and title]

Last modified on:
[DD.MM.YYYY]

Version:
[X.X]

[Blank lines]

[Copyright notice from config → Legal and Branding]

[Legal disclaimer text from config → Legal and Branding]

[Vendor/Developer name, registered address, website from config → Project Identity]
```

**Formatting:**
- Title: Calibri, 14 pt, bold, centred
- Text: Calibri, 11 pt, left-aligned
- Legal notice: Calibri, 9 pt, italic

---

### Page 2: Table of Contents

```
TABLE OF CONTENTS

1    [Requirement-ID]: [Requirement title]    [page]
2    [Requirement-ID]: [Requirement title]    [page]
3    [Requirement-ID]: [Requirement title]    [page]
...
```

**Formatting:**
- "TABLE OF CONTENTS" heading: Calibri, 14 pt, bold, centred
- Entries: Calibri, 11 pt, left-aligned
- Page numbers: right-aligned with dot leaders

**Tip:** Use Word's "Table of Contents" feature (References → Table of Contents)

---

### Page 3: List of Figures

```
LIST OF FIGURES

Fig. 1 [Screen name]    [page]
Fig. 2 [Screen name]    [page]
Fig. 3 [Screen name]    [page]
...
```

**Formatting:**
- "LIST OF FIGURES" heading: Calibri, 14 pt, bold, centred
- Entries: Calibri, 11 pt, left-aligned

---

### Pages 4+: Document Content

#### Level 1 Heading (Requirement)

```
[Requirement-ID]: [Requirement title]

Assignment:
[Concrete description of the requested change and the expected outcome.]
```

**Formatting:**
- Heading: Calibri, 13 pt, bold, blue (#0070C0)
- "Assignment:" subheading: Calibri, 11 pt, bold

#### Level 2 Heading (Subsection)

```
[Implementation section name from config]

Graphical description
```

**Formatting:**
- Heading: Calibri, 12 pt, bold
- Subheading: Calibri, 11 pt, bold, italic

#### Level 3 Heading (Sub-subsection)

```
Textual description
```

**Formatting:**
- Heading: Calibri, 11 pt, bold

#### Normal Text

```
Based on the requirement, the following will be added to the [activity/process name]:
[functionality description].
```

**Formatting:**
- Calibri, 11 pt
- Line spacing: 1.15
- Justified

---

## Tables

### Table — Change Summary

```
┌─────────────┬──────────────┬──────────┬──────────────┬────────┐
│ Requirement │ Change type  │ Priority │ Effort (h)   │ Status │
├─────────────┼──────────────┼──────────┼──────────────┼────────┤
│ [ID]        │ UI           │ Medium   │ 8            │ Draft  │
│ [ID]        │ UI           │ Medium   │ 4            │ Draft  │
└─────────────┴──────────────┴──────────┴──────────────┴────────┘
```

**Formatting:**
- Font: Calibri, 10 pt
- Header: bold, grey background (#D9D9D9)
- Rows: alternating colours (white, light grey #F2F2F2)
- Borders: 1 pt, black

---

## Images and Diagrams

### Inserting an Image

```
[IMAGE]

Fig. 1 [Screen name]
```

**Formatting:**
- Image: centred, max. width 15 cm
- Caption: Calibri, 10 pt, centred, italic
- Numbering: automatic (Insert → Caption)

---

## Use Case Model

```
UC_[ID per Use Case ID Scheme from config]

[Use case name]

Goal
[What is to be achieved]

Scope & Level
[Organization level per project]

Preconditions
[What must be true before starting]

Postcondition — success
[State after successful execution]

Postcondition — failure
[State after unsuccessful execution]

Actor
[Who performs the activity]

Trigger
[What starts the activity]

Activity description
1. Activate the activity
2. Enter [input values]
3. Save the entered data
4. Finish the activity

Extensions
2.a Enter [input values] for multiple selected items / all items

Variations
[If any]

Priority
Medium

Duration
[Estimated time]

Frequency
[How often it is performed]

Parent UC
[If applicable]

Child UC
[If applicable]

Contact
[Responsible person]

Secondary actors
[If any]

Open issues
[If any]
```

**Formatting:**
- UC heading: Calibri, 12 pt, bold
- Attributes: Calibri, 11 pt, bold
- Values: Calibri, 11 pt, regular
- Background: light grey (#F2F2F2)
- Borders: 1 pt, grey

---

## Bulleted List

```
The implementation will require the following changes:

• UI change 1
• UI change 2
• UI change 3
```

**Formatting:**
- Bullet: •
- Indent: 0.5 cm
- Font: Calibri, 11 pt

---

## Numbered List

```
Activity description:

1. Activate the activity
2. Enter [input values]
3. Save the entered data
4. Finish the activity
```

**Formatting:**
- Numbering: 1, 2, 3, ...
- Indent: 0.5 cm
- Font: Calibri, 11 pt

---

## Approval Table

```
┌──────────────────────┬──────────┬──────────┬────────────┐
│ Role                 │ Name     │ Signature│ Date       │
├──────────────────────┼──────────┼──────────┼────────────┤
│ Author               │ ________ │ ________ │ __________ │
│ Reviewer             │ ________ │ ________ │ __________ │
│ Head of department   │ ________ │ ________ │ __________ │
│ Project manager      │ ________ │ ________ │ __________ │
└──────────────────────┴──────────┴──────────┴────────────┘
```

**Formatting:**
- Table: 4 columns
- Header: bold, grey background
- Rows: alternating colours
- Row height: 1 cm (for signatures)

---

## Document Footer

```
[Copyright notice from config → Legal and Branding]

[Vendor/Developer name, registered address, website from config → Project Identity]
```

**Formatting:**
- Font: Calibri, 9 pt
- Alignment: centred
- Position: Footer
- Page numbering: right-aligned in the footer

---

## Word Styles

Recommended styles to configure:

| Style | Font | Size | Formatting |
|-------|------|------|------------|
| Heading 1 | Calibri | 13 pt | Bold, blue |
| Heading 2 | Calibri | 12 pt | Bold |
| Heading 3 | Calibri | 11 pt | Bold |
| Normal text | Calibri | 11 pt | Regular |
| Table | Calibri | 10 pt | Regular |
| Figure caption | Calibri | 10 pt | Italic |

---

## Page Numbering

- **Position**: Footer, right
- **Format**: "Page X of Y"
- **Start**: From page 1 (title page)

---

## Bookmarks and Hyperlinks

- **Table of Contents**: automatic hyperlinks to sections
- **List of Figures**: automatic hyperlinks to figures
- **Internal links**: hyperlinks between sections

---

## Review and Print Preparation

Before finalizing:

- [ ] All headings are correctly formatted
- [ ] All tables are correctly formatted
- [ ] All images are inserted and have captions
- [ ] The Table of Contents is updated
- [ ] Page numbering is correct
- [ ] All hyperlinks work
- [ ] The document has been checked for grammatical errors
- [ ] The document is ready to print

---

## Converting Markdown to DOCX

To convert the Markdown template to DOCX:

1. **Use Pandoc**:
   ```bash
   pandoc CHANGE-PROPOSAL-TEMPLATE.md -o CHANGE-PROPOSAL-TEMPLATE.docx
   ```

2. **Manually in Word**:
   - Open the Markdown file in Word
   - Copy the content
   - Paste it into a new Word document
   - Apply the formatting described above

3. **Use an online converter**:
   - Pandoc Online: https://pandoc.org/try/
   - CloudConvert: https://cloudconvert.com/

---

## Example Final Document

See: [example proposal path from config → *Where Things Are*]

That document is an example of a correctly formatted "Change Proposal" with:
- Title page
- Table of Contents
- List of Figures
- Detailed requirements
- Use case models
- Tables
- Images and diagrams

---

## Notes

- All colours should be in RGB format for consistency
- All fonts should be standard (Calibri, Arial)
- The document should be compatible with Microsoft Word 2010 and newer
- The document should be printable without issues

---

*Generated/modified by AI Kilo Code*

*This guide describes the structure and formatting of the Word document for a "Change Proposal".*
