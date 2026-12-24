/**
 * Official vendor documentation for each guide, shown under "Official documentation" on the article page.
 * Only first-party pages (the vendor or the standards body). Every link was checked to load on 2026-12-22.
 */
export interface SourceLink {
  label: string;
  url: string;
}

const MS = "https://support.microsoft.com/en-us";

export const articleSources: Record<string, SourceLink[]> = {
  "how-to-remove-duplicates-in-excel": [
    { label: "Microsoft Support: Find and remove duplicates", url: `${MS}/excel/find-and-remove-duplicates` },
    { label: "Microsoft Support: Filter for unique values or remove duplicate values", url: `${MS}/excel/get-started/filter-for-unique-values-or-remove-duplicate-values` },
  ],
  "aws-ec2-instance-types-explained": [
    { label: "AWS: Amazon EC2 instance types", url: "https://aws.amazon.com/ec2/instance-types/" },
    { label: "AWS Documentation: Amazon EC2 instance type specifications", url: "https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-types.html" },
  ],
  "why-is-chatgpt-so-slow": [
    { label: "OpenAI Status", url: "https://status.openai.com/" },
    { label: "OpenAI Help Center", url: "https://help.openai.com/en/" },
  ],
  "windows-11-pro-vs-home": [
    { label: "Microsoft Learn: BitLocker overview", url: "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/" },
    { label: "Microsoft Support: Find information about your Windows device (edition and version)", url: `${MS}/windows/experience/find-information-about-your-windows-device` },
  ],
  "linux-file-permissions-chmod-chown": [
    { label: "Linux manual page: chmod(1)", url: "https://man7.org/linux/man-pages/man1/chmod.1.html" },
    { label: "Linux manual page: chown(1)", url: "https://man7.org/linux/man-pages/man1/chown.1.html" },
  ],
  "excel-drop-down-list": [
    { label: "Microsoft Support: Create a drop-down list", url: `${MS}/excel/get-started/create-a-drop-down-list` },
  ],
  "docker-container-architecture": [
    { label: "Docker Docs: What is a container?", url: "https://docs.docker.com/learn/content/what-is-a-container/" },
    { label: "Docker Docs: Volumes", url: "https://docs.docker.com/engine/storage/volumes/" },
    { label: "Docker Docs: Networking overview", url: "https://docs.docker.com/engine/network/" },
  ],
  "chatgpt-file-upload-limits": [
    { label: "OpenAI Help Center: Uploading files, audio and videos to ChatGPT", url: "https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt" },
  ],
  "windows-server-2019-end-of-life": [
    { label: "Microsoft Lifecycle: Windows Server 2019", url: "https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2019" },
  ],
  "how-to-add-bullet-points-in-excel": [
    { label: "Microsoft Support: Insert bullets in a worksheet", url: `${MS}/excel/insert-bullets-in-a-worksheet` },
  ],
  "benefits-of-cloud-computing": [
    { label: "NIST SP 800-145: The NIST Definition of Cloud Computing", url: "https://csrc.nist.gov/pubs/sp/800/145/final" },
  ],
  "how-to-factory-reset-hp-laptop": [
    { label: "Microsoft Support: Reset your PC", url: `${MS}/windows/experience/backup-recovery/reset-your-pc` },
    { label: "Microsoft Support: Recovery options in Windows", url: `${MS}/windows/experience/backup-recovery/recovery-options-in-windows` },
  ],
  "how-to-unhide-rows-in-excel": [
    { label: "Microsoft Support: Hide or show rows or columns", url: `${MS}/excel/get-started/hide-or-show-rows-or-columns` },
  ],
  "cloud-download-vs-local-reinstall": [
    { label: "Microsoft Support: Reset your PC", url: `${MS}/windows/experience/backup-recovery/reset-your-pc` },
    { label: "Microsoft Support: Recovery options in Windows", url: `${MS}/windows/experience/backup-recovery/recovery-options-in-windows` },
  ],
  "how-to-screenshot-on-dell": [
    { label: "Microsoft Support: Use Snipping Tool to capture screenshots", url: `${MS}/windows/apps/use-snipping-tool-to-capture-screenshots` },
    { label: "Microsoft Support: Keyboard shortcuts in Windows", url: `${MS}/accessibility/windows/keyboard-shortcuts-in-windows` },
  ],
  "how-to-use-xlookup": [
    { label: "Microsoft Support: XLOOKUP function", url: `${MS}/excel/functions/xlookup-function` },
  ],
  "cloud-based-file-storage": [
    { label: "AWS: What is cloud storage?", url: "https://aws.amazon.com/what-is/cloud-storage/" },
    { label: "NIST SP 800-145: The NIST Definition of Cloud Computing", url: "https://csrc.nist.gov/pubs/sp/800/145/final" },
  ],
  "how-to-sort-in-google-sheets": [
    { label: "Google Docs Editors Help: Sort and filter your data", url: "https://support.google.com/docs/answer/3540681" },
  ],
  "tmf620-product-catalog-management-api": [
    { label: "TM Forum Open API on GitHub: TMF620 Product Catalog", url: "https://github.com/tmforum-apis/TMF620_ProductCatalog" },
  ],
  "how-to-freeze-columns-in-excel": [
    { label: "Microsoft Support: Freeze panes to lock rows and columns", url: `${MS}/excel/get-started/freeze-panes-to-lock-rows-and-columns` },
  ],
  "find-and-replace-in-excel": [
    { label: "Microsoft Support: Find or replace text and numbers on a worksheet", url: `${MS}/excel/get-started/find-or-replace-text-and-numbers-on-a-worksheet` },
  ],
  "spill-error-in-excel": [
    { label: "Microsoft Support: How to correct a #SPILL! error", url: `${MS}/excel/how-to-correct-a-spill-error` },
    { label: "Microsoft Support: Dynamic array formulas and spilled array behavior", url: `${MS}/excel/dynamic-array-formulas-and-spilled-array-behavior` },
  ],
  "microsoft-defender-for-cloud": [
    { label: "Microsoft Learn: What is Microsoft Defender for Cloud?", url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction" },
    { label: "Microsoft Learn: Cloud security posture management", url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management" },
  ],
  "what-is-agentic-ai": [
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents" },
  ],
  "how-to-clean-keyboard-keys": [
    { label: "Apple Support: How to clean the keyboard of your MacBook or MacBook Pro", url: "https://support.apple.com/en-us/102365" },
  ],
  "how-to-check-pc-specs": [
    { label: "Microsoft Support: Find information about your Windows device", url: `${MS}/windows/experience/find-information-about-your-windows-device` },
  ],
  "how-to-remove-blank-rows-in-excel": [
    { label: "Microsoft Support: Filter data in a range or table", url: `${MS}/excel/get-started/filter-data-in-a-range-or-table-in-excel` },
  ],
  // how-to-install-ubuntu has its own documentation box inside the article.
  "what-is-a-task-manager": [
    { label: "Microsoft Support: System configuration tools in Windows", url: `${MS}/windows/experience/system-configuration-tools-in-windows` },
  ],
  "insert-row-shortcut-excel": [
    { label: "Microsoft Support: Keyboard shortcuts in Excel", url: `${MS}/accessibility/excel/keyboard-shortcuts-in-excel` },
  ],
  "what-is-a-linux-device": [
    { label: "Linux kernel documentation: Linux allocated devices", url: "https://www.kernel.org/doc/html/latest/admin-guide/devices.html" },
    { label: "Linux manual page: hier(7), the filesystem layout", url: "https://man7.org/linux/man-pages/man7/hier.7.html" },
  ],
  "ai-security-posture-management": [
    { label: "OWASP: Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/" },
    { label: "NIST: AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
  ],
  "em-dash-on-mac": [
    { label: "Apple Support: Use emoji and symbols on Mac", url: "https://support.apple.com/guide/mac-help/use-emoji-and-symbols-on-mac-mchlp1560/mac" },
  ],
  "how-to-use-countif": [
    { label: "Microsoft Support: COUNTIF function", url: `${MS}/excel/get-started/use-the-countif-function-in-microsoft-excel` },
    { label: "Microsoft Support: SUMIF function", url: `${MS}/excel/functions/sumif-function` },
  ],
};
