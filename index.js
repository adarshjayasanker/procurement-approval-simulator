const readline = require("node:readline/promises");

const { stdin, stdout } = require("node:process");

// Application configuration

const APPROVAL_THRESHOLD = 10000;

const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

// Collect purchase information

async function collectPurchaseInformation(rl) {

    const employeeName = await rl.question("Enter Employee Name: ");

    const purchaseDescription = await rl.question("Enter Purchase Description: ");

    const purchaseAmountInput = await rl.question("Enter Purchase Amount (INR): ");

    return {
        employeeName,
        purchaseDescription,
        purchaseAmountInput
    };

}

// Validate purchase information

function validatePurchaseInformation(purchaseRequest) {

    const { employeeName, purchaseDescription, purchaseAmountInput } = purchaseRequest;

    if (employeeName.trim() === "") {
        return "Employee name cannot be empty.";
    }

    if (purchaseDescription.trim() === "") {
        return "Purchase description cannot be empty.";
    }

    const normalizedAmount = purchaseAmountInput.trim();

    const isNumeric = /^-?\d+(\.\d+)?$/.test(normalizedAmount);

    if (!isNumeric) {
        return "Purchase amount must be numeric.";
    }

    const purchaseAmount = Number(normalizedAmount);

    if (!Number.isFinite(purchaseAmount) || purchaseAmount <= 0) {
        return "Purchase amount must be greater than zero.";
    }

    return null;

}

// Evaluate approval requirement

function evaluateApprovalRequirement(purchaseAmount) {

    return purchaseAmount > APPROVAL_THRESHOLD;

}

// Display purchase summary

function displayPurchaseSummary(purchaseRequest, purchaseAmount, approvalRequired) {

    const { employeeName, purchaseDescription } = purchaseRequest;

    const formattedAmount = currencyFormatter.format(purchaseAmount);

    console.log("\n========================================");
    console.log("             PURCHASE SUMMARY");
    console.log("========================================");

    console.log("Employee Name        :", employeeName.trim());

    console.log("Purchase Description :", purchaseDescription.trim());

    console.log("Purchase Amount      :", formattedAmount);

    console.log("----------------------------------------");
    console.log("              APPROVAL STATUS");
    console.log("----------------------------------------");

    if (approvalRequired) {

        console.log("\nDecision: MANAGERIAL APPROVAL REQUIRED");

    } else {

        console.log("\nDecision: APPROVAL NOT REQUIRED");

    }

    console.log("\n========================================");

}

// Main application

async function main() {

    const rl = readline.createInterface({
        input: stdin,
        output: stdout
    });

    try {

        console.log("========================================");
        console.log("       PROCUREMENT APPROVAL SIMULATOR");
        console.log("========================================");

        // Collect information

        const purchaseRequest = await collectPurchaseInformation(rl);

        // Validate information

        const validationError = validatePurchaseInformation(purchaseRequest);

        if (validationError !== null) {

            console.log("\nError:", validationError);

            return;

        }

        // Convert purchase amount

        const purchaseAmount = Number(purchaseRequest.purchaseAmountInput.trim());

        // Evaluate approval requirement

        const approvalRequired = evaluateApprovalRequirement(purchaseAmount);

        // Display purchase summary

        displayPurchaseSummary(
            purchaseRequest,
            purchaseAmount,
            approvalRequired
        );

    } catch (error) {

        if (error.name === "AbortError") {

            console.log("\nApplication cancelled by user.");

        } else {

            console.error("\nUnexpected application error:", error.message);

            process.exitCode = 1;

        }

    } finally {

        // Always close the terminal interface

        rl.close();

    }

}

// Start application

main();