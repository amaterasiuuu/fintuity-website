import type { ServiceCategory } from "@/types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "accounting-financial-consulting",
    shortTitle: "Accounting & Consulting",
    title: "Accounting & Financial Consulting",
    icon: "accounting",
    tagline: "Accurate records, streamlined systems, and clearer decisions.",
    summary:
      "Maintain accurate financial records, streamline accounting operations, and gain meaningful financial insights to support better business decisions.",
    overview:
      "Sound financial decisions depend on reliable, timely numbers. Fintuity supports businesses with disciplined bookkeeping, accounts preparation, modern cloud accounting implementation, workflow automation, costing analysis, budgeting, and forecasting.",
    services: [
      "Bookkeeping Services",
      "Accounts Preparation",
      "Accounting System Implementation",
      "Document & Workflow Automation",
      "Inventory & Asset Management",
      "Costing & Cash Flow Analysis",
      "Inventory Physical Verification",
      "Asset Valuation Services",
      "Budgeting & Variance Analysis",
      "Business Planning & Forecasting",
    ],
    challenges: [
      {
        title: "Fragmented financial records",
        description:
          "Disconnected spreadsheets and manual tracking make it difficult to see accurate balances, receivables, or margins.",
      },
      {
        title: "Slow month-end visibility",
        description:
          "Without structured bookkeeping and reconciliation, leadership waits too long for usable financial reports.",
      },
      {
        title: "Unclear cash flow and costing",
        description:
          "Growing operations require disciplined variance analysis, inventory verification, and forward-looking budgeting.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "System & Record Review",
        description:
          "We assess your existing chart of accounts, documentation flow, and reporting requirements.",
      },
      {
        step: "02",
        title: "Cloud Setup & Automation",
        description:
          "We configure structured workflows using modern accounting tools including QuickBooks Online and Xero.",
      },
      {
        step: "03",
        title: "Periodic Reporting & Analysis",
        description:
          "We maintain accurate books and deliver costing, cash flow, budgeting, and variance insights.",
      },
    ],
    seoTitle: "Accounting & Financial Consulting | Fintuity",
    seoDescription:
      "Bookkeeping, accounts preparation, cloud accounting implementation, workflow automation, budgeting, and financial consulting services by Fintuity.",
  },
  {
    slug: "payroll-hr-services",
    shortTitle: "Payroll & HR",
    title: "Payroll & HR Services",
    icon: "payroll",
    tagline: "Structured, accurate, and compliant employee finance processes.",
    summary:
      "Streamline payroll operations and employee-related financial responsibilities through structured, accurate, and compliant processes.",
    overview:
      "Managing employee compensation involves recurring calculations, statutory deductions, benefit funds, and accurate documentation. Fintuity helps businesses administer payroll cycles, tax deductions, provident funds, WPPF, gratuity funds, and final settlements with clarity.",
    services: [
      "Payroll Automation",
      "Payroll Tax Computation & Deduction",
      "Provident Fund Setup & Management",
      "WPPF Calculations & Compliance",
      "Gratuity Fund Setup & Management",
      "Final Settlement Calculation",
    ],
    challenges: [
      {
        title: "Error-prone manual payroll",
        description:
          "Spreadsheet-driven salary runs increase the risk of miscalculations across allowances, deductions, and net pay.",
      },
      {
        title: "Statutory fund administration",
        description:
          "Setting up and maintaining Provident Fund, Gratuity Fund, and WPPF calculations requires consistent documentation.",
      },
      {
        title: "Confidentiality of employee data",
        description:
          "Compensation records demand disciplined confidentiality and controlled processing workflows.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Payroll Structure Mapping",
        description:
          "We align salary components, deduction policies, and statutory fund rules to your organization.",
      },
      {
        step: "02",
        title: "Automated Processing",
        description:
          "We establish repeatable payroll runs and accurate payroll tax computation each period.",
      },
      {
        step: "03",
        title: "Fund & Settlement Support",
        description:
          "We maintain ongoing fund schedules and prepare final settlement calculations when employees transition.",
      },
    ],
    seoTitle: "Payroll & HR Services | Fintuity",
    seoDescription:
      "Payroll automation, payroll tax computation, provident fund, WPPF compliance, gratuity fund setup, and final settlement calculation services.",
  },
  {
    slug: "corporate-rjscf-support",
    shortTitle: "Corporate & RJSCF",
    title: "Corporate & RJSCF Support",
    icon: "corporate",
    tagline: "Structured corporate formation and statutory filing support.",
    summary:
      "Get professional support for company formation, statutory documentation, registration, and ongoing corporate compliance.",
    overview:
      "Launching and maintaining a registered company requires accurate charter documents, timely statutory returns, and coordinated licensing. Fintuity assists with company formation, RJSCF registration, MOA and AOA preparation, annual returns, share transfers, and trade licensing.",
    services: [
      "Company Formation",
      "RJSCF Registration",
      "MOA & AOA Preparation",
      "Filing of Annual Return Submission",
      "Share Transfer & Director Change",
      "Trade License, IRC, ERC Support",
    ],
    challenges: [
      {
        title: "Complex formation paperwork",
        description:
          "Preparing compliant Memorandum and Articles of Association and completing RJSCF documentation takes careful coordination.",
      },
      {
        title: "Ongoing statutory filings",
        description:
          "Annual return submissions, share transfers, and director changes must be recorded accurately and kept up to date.",
      },
      {
        title: "Multiple licensing renewals",
        description:
          "Coordinating Trade License, IRC, and ERC requirements consumes valuable operational focus.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Entity & Scope Planning",
        description:
          "We review the corporate structure, ownership requirements, and applicable registration checklists.",
      },
      {
        step: "02",
        title: "Documentation Preparation",
        description:
          "We draft and organize MOA, AOA, board resolutions, and statutory filing packets accurately.",
      },
      {
        step: "03",
        title: "Submission & Ongoing Support",
        description:
          "We coordinate filings and assist with ongoing annual returns, changes, and trade license renewals.",
      },
    ],
    seoTitle: "Corporate & RJSCF Support | Fintuity",
    seoDescription:
      "Company formation, RJSCF registration, MOA & AOA preparation, annual returns, share transfers, director changes, Trade License, IRC, and ERC support.",
  },
  {
    slug: "taxation-regulatory-compliance",
    shortTitle: "Taxation & Compliance",
    title: "Taxation & Regulatory Compliance",
    icon: "taxation",
    tagline: "Disciplined tax, VAT, and regulatory documentation.",
    summary:
      "Navigate taxation and regulatory requirements with professional assistance, accurate documentation, and structured compliance support.",
    overview:
      "Evolving tax and VAT rules make organized documentation essential for businesses and individuals alike. Fintuity provides tax planning, return preparation, assessment representation, TDS/VDS challan support, VAT compliance, cash incentive consultancy, and customs advisory.",
    services: [
      "Tax Planning & Strategy",
      "Tax Return Preparation & Submission",
      "Tax Assessment & Representation",
      "Individual Tax Planning",
      "Collection of TSD & VDS Challan",
      "TDS Return Preparation & Submission",
      "Tax Refund Claim Support",
      "VAT Registration",
      "VAT Return Filing & Compliance",
      "Cash Incentive Consultancy",
      "Customs Advisory Services",
    ],
    challenges: [
      {
        title: "Recurring compliance deadlines",
        description:
          "Monthly VAT returns, TDS returns, and annual tax submissions require consistent tracking and reconciliation.",
      },
      {
        title: "Documentation during assessments",
        description:
          "Incomplete challans or unorganized supporting schedules add friction during tax assessment reviews.",
      },
      {
        title: "Indirect tax & trade advisory",
        description:
          "Cash incentives and customs considerations benefit from structured regulatory review and clear recordkeeping.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Compliance Review",
        description:
          "We map applicable corporate tax, individual tax, TDS, VDS, and VAT obligations to your business activity.",
      },
      {
        step: "02",
        title: "Reconciliation & Documentation",
        description:
          "We reconcile underlying accounting records with challans, invoices, and supporting regulatory forms.",
      },
      {
        step: "03",
        title: "Filing & Representation",
        description:
          "We prepare timely returns and support documentation during assessments or refund claim processes.",
      },
    ],
    seoTitle: "Taxation & Regulatory Compliance | Fintuity",
    seoDescription:
      "Tax planning, return preparation, TDS/VDS compliance, VAT registration and filing, assessment representation, cash incentive, and customs advisory in Bangladesh.",
  },
  {
    slug: "ngoab-consultancy-services",
    shortTitle: "NGOAB Consultancy",
    title: "NGOAB Consultancy Services",
    icon: "ngoab",
    tagline: "Dedicated regulatory and project approval documentation for NGOs.",
    summary:
      "Support your organization's registration, regulatory documentation, foreign project approvals, and ongoing NGOAB-related requirements.",
    overview:
      "Non-governmental organizations operating with foreign assistance must navigate structured NGO Affairs Bureau filings and ongoing project monitoring. Fintuity supports registration, renewals, FD-1 through FD-10 documentation, audit coordination, and foreign personnel processing.",
    services: [
      "NGO Registration & Renewal",
      "FD-1 Form Preparation & Submission",
      "FD-6 Form Preparation",
      "Emergency Project Approval via FD-7",
      "FD-9, FD-10 Form Assistance",
      "Audit Support by Listed Auditors",
      "Support on Appointing Foreigners",
      "Visa Issuance",
      "Work Permit Processing",
      "Ongoing Liaison & Project Monitoring",
    ],
    challenges: [
      {
        title: "Detailed FD-series documentation",
        description:
          "Preparing FD-1, FD-6, FD-7, FD-9, and FD-10 packages requires precise alignment across project narratives and budgets.",
      },
      {
        title: "Coordination of foreign personnel",
        description:
          "Appointment support, visa issuance, and work permit processing involve sequential regulatory submissions.",
      },
      {
        title: "Audit & monitoring readiness",
        description:
          "Ongoing liaison and audit support by listed auditors depend on well-maintained project records.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Requirement Assessment",
        description:
          "We identify the exact registration, renewal, FD-form, or personnel processing requirements for your project.",
      },
      {
        step: "02",
        title: "Structured File Preparation",
        description:
          "We organize project forms, supporting budgets, and audit documentation with thorough internal review.",
      },
      {
        step: "03",
        title: "Liaison & Monitoring",
        description:
          "We assist with ongoing submissions, audit coordination, and structured project compliance monitoring.",
      },
    ],
    seoTitle: "NGOAB Consultancy Services | Fintuity",
    seoDescription:
      "NGO registration and renewal, FD-1, FD-6, FD-7, FD-9, FD-10 form assistance, audit support, foreign personnel visa and work permit processing.",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((service) => service.slug === slug);
}
