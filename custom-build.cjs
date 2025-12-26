const fs = require("fs-extra")
const path = require("path")

// absolute bench root
const benchRoot = path.resolve(__dirname, "..", "..")

// CRM frontend src (REAL one used by build)
const crmSrc = path.join(
    benchRoot,
    "apps",
    "crm",
    "frontend",
    "src"
)

// Your overrides
const overrideSrc = path.join(
    __dirname,
    "frontend",
    "src_override"
)

console.log("🔧 CRM Overrides: starting")

if (!fs.existsSync(overrideSrc)) {
    console.log("⚠️  No src_override found, nothing to apply")
    process.exit(0)
}

// Copy overrides INTO crm frontend src
fs.copySync(overrideSrc, crmSrc, {
    overwrite: true,
    errorOnExist: false,
})

console.log("✅ CRM Overrides applied directly to CRM frontend src")
