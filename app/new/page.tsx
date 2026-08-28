import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { NewResearchForm } from "@/components/new-research-form";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function NewResearchPage() { return <div className="newPage"><header className="newHeader"><Logo /><div className="newHeaderActions"><LanguageSwitcher /><Link href="/dashboard"><ArrowLeft size={15} />Back to workspace</Link></div></header><main className="newMain"><div className="newIntro"><span className="sectionEyebrow">NEW RESEARCH RUN</span><h1>What market should the agent explore?</h1><p>Describe the product, target customer, and commercial constraints. Fieldnote will build and adapt the research strategy.</p></div><NewResearchForm /></main></div>; }
