using Microsoft.EntityFrameworkCore;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext> options) 
            : base(options)
        {
        }

        public DbSet<Project> Projects { get; set; }
        public DbSet<ContactInquiry> ContactInquiries { get; set; }

        public DbSet<TechnicalWritingService> TechnicalWritingServices { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed initial projects to ensure the portfolio 
            // is never empty upon deployment.
            modelBuilder.Entity<Project>().HasData(
                new Project 
                { 
                    Id = 1, 
                    Title = "QRForge", 
                    Description = "QRForge is a custom, cross-platform QR " +
                                  "Code Generator built with C# and .NET " +
                                  "10. Featuring a sleek industrial UI " +
                                  "theme, this tool is designed for " +
                                  "developers and users who need to " +
                                  "generate and log QR codes efficiently.",
                    ImagePath = "/images/qrforge-logo.png",
                    Problem = "Users needed a fast, reliable, offline " +
                              "desktop tool to generate QR codes without " +
                              "paying for subscription web services.",
                    Solution = "Built a standalone, cross-platform " +
                               "desktop application using Avalonia UI " +
                               "for instant, local QR generation.",
                    TechStack = "C#, .NET 10, Avalonia UI"
                },
                new Project 
                { 
                    Id = 2, 
                    Title = "Nexus Sports Center", 
                    Description = "Nexus Sports Center is a comprehensive " + 
                                  "sports management web app. It " + 
                                  "streamlines operations by allowing " + 
                                  "users to create teams, manage player " + 
                                  "rosters, and assign home venues. " + 
                                  "With intuitive tools to schedule " + 
                                  "matches, log game results, and " + 
                                  "seamlessly filter historical scores, " + 
                                  "it serves as the ultimate hub for " + 
                                  "organizing competitive play.",
                    ImagePath = "/images/Nexus-logo.png",
                    Problem = "Local sports leagues lacked a unified " +
                              "system to manage rosters, schedule games, " +
                              "and track historical scores.",
                    Solution = "Developed a comprehensive relational " +
                               "database and UI to streamline all " +
                               "league logistics in one hub.",
                    TechStack = "C#, ASP.NET Core MVC, EF Core, SQL Server"
                },
                new Project 
                { 
                    Id = 3, 
                    Title = "Dance Studio Management", 
                    Description = "A full-stack .NET 10 MVC portal " + 
                                  "designed to eliminate the logistical " + 
                                  "chaos of running a modern dance " + 
                                  "studio. Features include class " + 
                                  "registration, secure tuition billing, " + 
                                  "competition tracking, and role-based " + 
                                  "dashboards for directors, " + 
                                  "instructors, and parents.",
                    ImagePath = "/images/dance-logo.png",
                    Problem = "Studio directors were drowning in paper " +
                              "registration forms and disorganized " +
                              "tuition billing processes.",
                    Solution = "Created a secure, role-based portal to " +
                               "automate class sign-ups, billing, and " +
                               "competition tracking.",
                    TechStack = "C#, .NET 10, HTML/CSS, Bootstrap 5"
                }
            );

            // Seed plain-English technical writing offerings mapped to Knowledge PDFs.
            modelBuilder.Entity<TechnicalWritingService>().HasData(
                new TechnicalWritingService
                {
                    Id = 1,
                    Title = "Step-by-Step Team Checklists & Playbooks",
                    BusinessProblem = "New hires keep asking the same questions, or steps get skipped during opening, closing, or equipment setups.",
                    PlainEnglishExamples = "Onboarding new hires, opening/closing checklists, seasonal HVAC maintenance, and CNC router tool changes.",
                    TechnicalTerm = "Standard Operating Procedure (SOP)",
                    Description = "Clear, step-by-step checklists with safety prerequisites, verification checks, and completion criteria anyone on the crew can follow.",
                    Category = "SOP",
                    SamplePdfPrimary = "SOP-HVAC-104_ Commercial RTU Preventive Maintenance.pdf",
                    SamplePdfSecondary = "SOP-MFG-208_ 3-Axis CNC Router Tool Change.pdf",
                    DisplayOrder = 1
                },
                new TechnicalWritingService
                {
                    Id = 2,
                    Title = "Customer & Staff Quick-Start Guides",
                    BusinessProblem = "Customers or new staff get stuck setting up a portal, login, or piece of hardware on day one—causing avoidable support calls.",
                    PlainEnglishExamples = "Repeatable customer guides, first-10-minutes admin portal setup, and 5-minute card reader activation.",
                    TechnicalTerm = "End-User Quick-Start Guide (QSG)",
                    Description = "Short, repeatable setup guides that get customers and staff from unboxing or first login to working smoothly in minutes.",
                    Category = "Guide",
                    SamplePdfPrimary = "QSG-SW-402_ Admin Portal First 10 Minutes.pdf",
                    SamplePdfSecondary = "QSG-HW-401_ Smart Cashless Card Reader.pdf",
                    DisplayOrder = 2
                },
                new TechnicalWritingService
                {
                    Id = 3,
                    Title = "Fix-It & Emergency Triage Guides",
                    BusinessProblem = "When equipment acts up mid-shift or a web portal slows down, staff waste hours guessing instead of checking root causes in order.",
                    PlainEnglishExamples = "Rapid field triage for iced cooling coils and step-by-step recovery for 502 web outages or database lockups.",
                    TechnicalTerm = "Troubleshooting Runbook",
                    Description = "Symptom-first diagnostic playbooks that walk technicians and ops staff from rapid triage to verified recovery and escalation.",
                    Category = "Runbook",
                    SamplePdfPrimary = "RB-MECH-501_ Evaporator Coil Icing Runbook.pdf",
                    SamplePdfSecondary = "RB-OPS-502_ HTTP 502 & SQL Pool Exhaustion.pdf",
                    DisplayOrder = 3
                },
                new TechnicalWritingService
                {
                    Id = 4,
                    Title = "Shop-Floor Chemical & Hazard Sheets",
                    BusinessProblem = "Your crew handles cleaners, solvents, or refrigerants and needs fast PPE, storage, and first-aid answers without digging through binders.",
                    PlainEnglishExamples = "Isopropyl alcohol shop-cleaner handling and R-410A refrigerant safety rules (always verified against supplier sheets).",
                    TechnicalTerm = "Safety Data Sheet (SDS · 16-Section GHS)",
                    Description = "Structured hazard, PPE, spill-response, and first-aid references formatted cleanly for shop and field visibility.",
                    Category = "SDS",
                    SamplePdfPrimary = "SDS-CHEM-001_ Isopropyl Alcohol 99%.pdf",
                    SamplePdfSecondary = "SDS-CHEM-002_ R-410A Refrigerant Blend.pdf",
                    DisplayOrder = 4
                },
                new TechnicalWritingService
                {
                    Id = 5,
                    Title = "App-to-App Connection Guides",
                    BusinessProblem = "Two software tools or connected devices need to share live inventory or payment updates without manual spreadsheets.",
                    PlainEnglishExamples = "Pulling live machine stock counts into a dashboard and sending instant payment/dispense webhook alerts.",
                    TechnicalTerm = "REST API & Webhook Reference",
                    Description = "Exact request/response schemas, authentication rules, error codes, and retry policies so integrations work cleanly.",
                    Category = "API",
                    SamplePdfPrimary = "API Ref_ Get Machine Inventory.pdf",
                    SamplePdfSecondary = "API Ref_ Dispense Settlement Webhook.pdf",
                    DisplayOrder = 5
                },
                new TechnicalWritingService
                {
                    Id = 6,
                    Title = "System & Workflow Blueprints",
                    BusinessProblem = "Nobody has a clear map of how your website, user roles, database, and field equipment connect—making upgrades risky.",
                    PlainEnglishExamples = "Multi-role scheduling portal layout (Admin, Staff, Member) and cellular fleet telemetry ingestion pipeline.",
                    TechnicalTerm = "System Architecture Overview",
                    Description = "Plain, structured blueprints showing every component, security boundary, request flow, and engineering trade-off.",
                    Category = "Architecture",
                    SamplePdfPrimary = "ARCH-WEB-301_ Multi-Role Scheduling Web Portal.pdf",
                    SamplePdfSecondary = "ARCH-SYS-302_ Fleet Telemetry Ingestion Pipeline.pdf",
                    DisplayOrder = 6
                },
                new TechnicalWritingService
                {
                    Id = 7,
                    Title = "Developer Integration Snippets",
                    BusinessProblem = "Your developer or contractor needs safe, copy-paste-ready starter code so connections do not drop requests or leak security checks.",
                    PlainEnglishExamples = "Typed C#/.NET HTTP client setup and constant-time webhook signature verification.",
                    TechnicalTerm = "Code Integration & SDK Guide",
                    Description = "Production-ready integration examples with lifecycle management, timeout handling, and cryptographic verification.",
                    Category = "DevGuide",
                    SamplePdfPrimary = "DEV-CS-601_ Typed HttpClient Wrapper.pdf",
                    SamplePdfSecondary = "DEV-CS-602_ Constant-Time Webhook Validator.pdf",
                    DisplayOrder = 7
                },
                new TechnicalWritingService
                {
                    Id = 8,
                    Title = "Customer & Team Update Notes",
                    BusinessProblem = "Staff and partners get caught off guard by software updates—missing new tools or breaking existing workflows.",
                    PlainEnglishExamples = "Major platform feature launches and critical hotfix/rollback summaries.",
                    TechnicalTerm = "Software Release Notes",
                    Description = "Clear summaries of what changed, who is affected, breaking-change actions, and verification/rollback steps.",
                    Category = "ReleaseNotes",
                    SamplePdfPrimary = "REL-2.0.0_ Major Platform Release Notes.pdf",
                    SamplePdfSecondary = "REL-2.0.3_ Critical Patch Release Notes.pdf",
                    DisplayOrder = 8
                }
            );
        }
    }
}