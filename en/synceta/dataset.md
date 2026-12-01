---
title: "Datasets"
description: "Explains how to move scenario inputs into variables with SyncETA datasets and run a scenario repeatedly, once per row. Covers spreadsheet editing, Excel import, AI auto-fill, private variables, and use in scenario generation, runs, and schedules."
head:
  - - meta
    - name: keywords
      content: SyncETA, dataset, data-driven testing, variables, Excel import, Auto-Fill Data with AI, private variables, repeated runs
  - - meta
    - property: og:title
      content: "Datasets | SyncETA"
  - - meta
    - property: og:description
      content: "How to manage test inputs as variables and rows and use them in scenario generation, runs, and schedules."
sort: 700
---

# Datasets

A dataset manages scenario input values as a table. Columns are **variables**, and each row is the **set of data** used for one run. Use datasets to run one scenario repeatedly with different input combinations, or to keep changing values such as accounts and search terms out of the scenario itself.

## Dataset list

Go to **Test Resources > Dataset** in the left menu. You can search the list by title, description, creator, or last editor.

![Dataset list screen](../../ko/synceta/image/screens/dataset-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Download Form]** — Downloads the Excel template for registering data. |
| 2 | **[New Dataset]** — Creates a new dataset. |
| 3 | **Search dataset title** — Searches datasets. |
| 4 | **Dataset row** — Shows the title and description, AI model used, and created/updated time. Datasets filled with AI auto-fill also show the **AI model used**. |

## Create a dataset

![Dataset editor](../../ko/synceta/image/screens/dataset-edit.png)

| No. | Description |
| :-: | :--- |
| 1 | **Basic Information** — Dataset title, dataset description, AI model used |
| 2 | **[Create from Excel]** — Fills the sheet from an Excel file. |
| 3 | Variable (column) headers — A lock icon marks a private variable. |
| 4 | Data rows — Each row is used for one run. |
| 5 | **[Save Dataset]** |

1. Click **[New Dataset]**.
2. Under **Basic Information** (①), enter the dataset title and description.
3. Fill in the variables (columns) (③) and data rows (④) in the **Dataset Input** spreadsheet. If you have an Excel file, import it with **[Create from Excel]** (②).
4. Click **[Save Dataset]** (⑤).

### Edit the spreadsheet

Select a cell and right-click to open the following menu.

![Spreadsheet right-click menu](../../ko/synceta/image/screens/dataset-context.png)

| No. | Description |
| :-: | :--- |
| 1 | **Add Variable / Rename Variable / Delete Variable** — Manages columns. You can't create two variables with the same name. **Set as Private Variable** (**Unset Private Variable** on a private column) marks a column as holding sensitive values such as passwords. Values in private columns are masked on screen and encrypted when saved. |
| 2 | **Add Data Row / Delete Data Row** — Enter the number of rows to add several rows at once. |
| 3 | **Load Variable List from Scenario** — Pick a scenario to add, as columns, only the variables it uses that the sheet doesn't have yet. Existing columns, data, and private flags stay as they are. |
| 4 | **Auto-Fill Data with AI** — AI generates mock data that matches the variable names and fills it in. See below. |
| 5 | **Import Excel File** — Replaces the current sheet's contents with the data in the file. |

### Import from Excel

Put the variable names in the first row. If you use the template downloaded from the list, the variable names go in row 8. If a variable name is missing, the same variable name appears twice, or a column has values but no variable name, the file isn't imported and you're told why. Password-protected files can't be read.

### Auto-fill data with AI

![Auto-Fill Data with AI dialog](../../ko/synceta/image/screens/dataset-ai-fill.png)

| No. | Description |
| :-: | :--- |
| 1 | **Apply Scope** — **Fill Selected Cells Only** / **Fill All Cells** |
| 2 | **Request Note** — Describe the data you want. |
| 3 | **Model** — The AI model to use |
| 4 | **[Fill]** |

1. Select the area to fill, right-click, and choose **Auto-Fill Data with AI**.
2. Under **Apply Scope** (①), choose **Fill Selected Cells Only** or **Fill All Cells**.
3. If needed, write a **Request Note** (②; for example, "Generate data for Korea"), check the **Model** (③) to use, and click **[Fill]** (④).

Only the variable names of the columns to fill, the number of rows, and the request note are sent to the AI. Values already in the sheet are not sent. While data is being generated, "Generating mock data" is shown.

## Use variables in scenarios

Write a variable in a record's input value as `${variableName}`. For example, if the dataset has an `email` column, set the input record's value to `${email}`. You can also mix several variables in one input value. For records you recorded yourself, you can also link a column by entering its name in the **Variable Name** field when editing the record.

## Where datasets are used

| Where | What happens |
| :--- | :--- |
| Scenario generation – Describe the test you want | Pick it under **Advanced settings > Dataset** in the generation dialog. The AI builds steps using the variable names, and the values in the first row are entered in the browser during generation. |
| Scenario generation – Create from a test case document | Pick a **Generation dataset** for each document row, or use **[Apply dataset]**. The first data row is used, and the number of scenarios doesn't increase. |
| Scenario run | If you pick one under **Dataset** in the run options, **Repeat Count** is fixed to the number of data rows, and each iteration runs with the values from one row. |
| Collection | Set the dataset and repeat count separately for each scenario in the collection. See [Collections](./collection). |
| Story | Pick a dataset in the story run options. See [Stories](./story). |
| Scheduler | Specify a dataset when you register a schedule. See [Scheduler](./scheduler). |

For how to create and run scenarios, see [Create scenarios](./scenario-create) and [Run scenarios and view results](./scenario-run).

## Actual values are not sent to AI

When a scenario is generated, the AI model receives only variable placeholders such as `${email}`. The actual values are swapped in on your PC right before each browser action runs. If the model tries to replace a placeholder with some other string during generation, that action isn't executed. The **Generation prompt preview** in the document method doesn't show actual values either.

::: tip Use private variables for account details
Make values that must not be exposed, such as login IDs and passwords, private variables. They're masked on screen and encrypted when saved. To manage site login credentials separately, you can use the **Site Auth Management** menu.
:::

## Edit and delete

Open a dataset from the list, edit it, and click **[Save Dataset]**. If you try to leave without saving, you're asked to confirm. A dataset that's linked to scenarios, schedules, or other items can be deleted only after you remove those links. You can leave **comments** on each dataset.
