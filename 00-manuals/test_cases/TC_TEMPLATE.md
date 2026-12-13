# Test Case Template

**Generated/modified by AI RooCode 3.51.1, used model minimax-m2.5**

This is a reference template for creating test cases for any system under test. The structure below must be followed when creating new test cases.

---

## Test Case Format

| Field | Value |
|-------|-------|
| **Form ID** | `[PROJECT]-TF-TC-XXXX` |
| **Testing and Deployment Project** | `[PROJECT]` |
| **Company** | `[Company]` |
| **Tested Module — Name** | `[MODULE NAME]` |
| **Tested Module — ID** | `[MODULE ID]` |
| **Test Case Name** | `[Test case name]` |
| **Test Case ID** | `TC_XXXX` |
| **Test Result** | ☐ Test completed without errors.<br>☐ Test completed with errors. |
| **Problems Detected** | |
| **Test Start** *(day/month/year hour:minute)* | |
| **Test End** *(day/month/year hour:minute)* | |
| **Test Location** | |
| **Tested By — Name** | `[NAME]` |
| **I. Test Case Characteristics** | [Test case description — what is being tested] |
| **II. Expected Behaviour of the Tested Module** | [Expected test result] |
| **III. Conditions Required to Perform the Test** | [Requirements and conditions required to perform the test] |
| **IV. Testing Procedure** | [Testing steps — numbered steps] |

---

## Completion Instructions

### Document Header

| Field | Description | Example |
|-------|-------------|---------|
| Form ID | `[PROJECT]-TF-TC-XXXX` where `[PROJECT]` is the project abbreviation | `[PROJECT]-TF-TC-0001` |
| Tested module name | Name of the module in the system under test | User registration |
| Test case name | Short name of the operation | Create a new record with a unique identifier |
| Test case ID | Unique identifier | TC_0001 |

### Results Section

- **Test completed without errors** - tick if the test passed successfully
- **Test completed with errors** - tick if the test failed
- **Problems detected** - description of errors, if any

### Time Data

- **Test start** - date and time of start (day/month/year hour:minute)
- **Test end** - date and time of completion
- **Test location** - environment (development, testing, production)
- **Tested by** - name of the tester

### Test Case Characteristics (I.)

A brief description of what is being tested within the test case. It should contain:
- Which operation is performed
- Which data are entered
- What the expected output is

### Expected Behaviour of the Tested Module (II.)

Description of the expected behaviour of the system after the test is performed:
- What should happen after the operation is completed successfully
- Which messages are expected
- Which database changes are expected

### Conditions Required to Perform the Test (III.)

A list of requirements and conditions:
- Initial state of the system
- Required tester permissions
- Required input data
- Activity assigned to the tester

### Testing Procedure (IV.)

A numbered list of steps to be performed:
1. Start the activity
2. Insert the input data
3. Verify the output
4. Save/confirm the operation

---

## Naming Rules

- File name: `TC_XXXX_Test_case_name.docx`
- Test ID: `TC_XXXX` (sequential number)
- Form ID format: `[PROJECT]-TF-TC-XXXX`

## Completed Example

See: [link to a completed test case in this folder]

---

*This template was created as a standard for test cases in the project.*
