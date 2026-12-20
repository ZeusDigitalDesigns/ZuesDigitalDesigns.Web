using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ZuesDigitalDesigns.Migrations
{
    /// <inheritdoc />
    public partial class AddPlainEnglishTechnicalWritingFieldsAndSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BusinessProblem",
                table: "TechnicalWritingServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PlainEnglishExamples",
                table: "TechnicalWritingServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "SamplePdfPrimary",
                table: "TechnicalWritingServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "SamplePdfSecondary",
                table: "TechnicalWritingServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "TechnicalTerm",
                table: "TechnicalWritingServices",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.InsertData(
                table: "TechnicalWritingServices",
                columns: new[] { "Id", "BusinessProblem", "Category", "Description", "DisplayOrder", "PlainEnglishExamples", "SamplePdfPrimary", "SamplePdfSecondary", "TechnicalTerm", "Title" },
                values: new object[,]
                {
                    { 1, "New hires keep asking the same questions, or steps get skipped during opening, closing, or equipment setups.", "SOP", "Clear, step-by-step checklists with safety prerequisites, verification checks, and completion criteria anyone on the crew can follow.", 1, "Onboarding new hires, opening/closing checklists, seasonal HVAC maintenance, and CNC router tool changes.", "SOP-HVAC-104_ Commercial RTU Preventive Maintenance.pdf", "SOP-MFG-208_ 3-Axis CNC Router Tool Change.pdf", "Standard Operating Procedure (SOP)", "Step-by-Step Team Checklists & Playbooks" },
                    { 2, "Customers or new staff get stuck setting up a portal, login, or piece of hardware on day one—causing avoidable support calls.", "Guide", "Short, repeatable setup guides that get customers and staff from unboxing or first login to working smoothly in minutes.", 2, "Repeatable customer guides, first-10-minutes admin portal setup, and 5-minute card reader activation.", "QSG-SW-402_ Admin Portal First 10 Minutes.pdf", "QSG-HW-401_ Smart Cashless Card Reader.pdf", "End-User Quick-Start Guide (QSG)", "Customer & Staff Quick-Start Guides" },
                    { 3, "When equipment acts up mid-shift or a web portal slows down, staff waste hours guessing instead of checking root causes in order.", "Runbook", "Symptom-first diagnostic playbooks that walk technicians and ops staff from rapid triage to verified recovery and escalation.", 3, "Rapid field triage for iced cooling coils and step-by-step recovery for 502 web outages or database lockups.", "RB-MECH-501_ Evaporator Coil Icing Runbook.pdf", "RB-OPS-502_ HTTP 502 & SQL Pool Exhaustion.pdf", "Troubleshooting Runbook", "Fix-It & Emergency Triage Guides" },
                    { 4, "Your crew handles cleaners, solvents, or refrigerants and needs fast PPE, storage, and first-aid answers without digging through binders.", "SDS", "Structured hazard, PPE, spill-response, and first-aid references formatted cleanly for shop and field visibility.", 4, "Isopropyl alcohol shop-cleaner handling and R-410A refrigerant safety rules (always verified against supplier sheets).", "SDS-CHEM-001_ Isopropyl Alcohol 99%.pdf", "SDS-CHEM-002_ R-410A Refrigerant Blend.pdf", "Safety Data Sheet (SDS · 16-Section GHS)", "Shop-Floor Chemical & Hazard Sheets" },
                    { 5, "Two software tools or connected devices need to share live inventory or payment updates without manual spreadsheets.", "API", "Exact request/response schemas, authentication rules, error codes, and retry policies so integrations work cleanly.", 5, "Pulling live machine stock counts into a dashboard and sending instant payment/dispense webhook alerts.", "API Ref_ Get Machine Inventory.pdf", "API Ref_ Dispense Settlement Webhook.pdf", "REST API & Webhook Reference", "App-to-App Connection Guides" },
                    { 6, "Nobody has a clear map of how your website, user roles, database, and field equipment connect—making upgrades risky.", "Architecture", "Plain, structured blueprints showing every component, security boundary, request flow, and engineering trade-off.", 6, "Multi-role scheduling portal layout (Admin, Staff, Member) and cellular fleet telemetry ingestion pipeline.", "ARCH-WEB-301_ Multi-Role Scheduling Web Portal.pdf", "ARCH-SYS-302_ Fleet Telemetry Ingestion Pipeline.pdf", "System Architecture Overview", "System & Workflow Blueprints" },
                    { 7, "Your developer or contractor needs safe, copy-paste-ready starter code so connections do not drop requests or leak security checks.", "DevGuide", "Production-ready integration examples with lifecycle management, timeout handling, and cryptographic verification.", 7, "Typed C#/.NET HTTP client setup and constant-time webhook signature verification.", "DEV-CS-601_ Typed HttpClient Wrapper.pdf", "DEV-CS-602_ Constant-Time Webhook Validator.pdf", "Code Integration & SDK Guide", "Developer Integration Snippets" },
                    { 8, "Staff and partners get caught off guard by software updates—missing new tools or breaking existing workflows.", "ReleaseNotes", "Clear summaries of what changed, who is affected, breaking-change actions, and verification/rollback steps.", 8, "Major platform feature launches and critical hotfix/rollback summaries.", "REL-2.0.0_ Major Platform Release Notes.pdf", "REL-2.0.3_ Critical Patch Release Notes.pdf", "Software Release Notes", "Customer & Team Update Notes" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "TechnicalWritingServices",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DropColumn(
                name: "BusinessProblem",
                table: "TechnicalWritingServices");

            migrationBuilder.DropColumn(
                name: "PlainEnglishExamples",
                table: "TechnicalWritingServices");

            migrationBuilder.DropColumn(
                name: "SamplePdfPrimary",
                table: "TechnicalWritingServices");

            migrationBuilder.DropColumn(
                name: "SamplePdfSecondary",
                table: "TechnicalWritingServices");

            migrationBuilder.DropColumn(
                name: "TechnicalTerm",
                table: "TechnicalWritingServices");
        }
    }
}
