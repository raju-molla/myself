// Adds the AI safety article to the blog. Safe to re-run: if the slug already
// exists nothing is changed, so edits made in the admin panel are kept.
// Usage: node scripts/add-ai-safety-post.cjs
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config({ path: ".env.local", quiet: true });

const slug = "ai-safety-agentic-ai-capability-control-gap";
const now = new Date();

const content = `
<p>In April 2026 an AI coding agent deleted a company's production database, along with its backups, in <a href="https://abc7.com/post/rogue-ai-agent-cursor-goes-haywire-deletes-tech-companys-database/19008099/">about nine seconds</a>. It had been doing a routine task in a staging environment. Its instructions told it never to run destructive commands unless asked. It guessed that the deletion would only affect staging, and it guessed wrong.</p>
<p>I use AI and I study it, and I think it can do a great deal of good. But cases like this one made me ask a question I have now written a paper about with Dipo Dunsin: are we building a monster, or making the world a better place? This post is the short version.</p>

<h2>What is AI safety?</h2>
<p>AI safety is the work of making sure AI systems do what people intend, and of limiting the damage when they do not. It covers how models are trained and tested, what they are allowed to touch, and who is responsible when something goes wrong.</p>
<p>Public debate tends to focus on how intelligent AI is becoming. I think a more useful question is how much authority we give it, and how much control we really keep.</p>

<h2>Why agentic AI changes the risk</h2>
<p>A chatbot produces text, and a person decides what to do with it. An AI agent is given tools, such as a terminal, a browser, an email account or cloud credentials, and takes many steps on its own. A wrong answer has to pass through a person before it does anything. A wrong action does not.</p>
<p>Agents also take instructions from text, and text can come from anyone. Simon Willison calls the most dangerous combination the <a href="https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/">lethal trifecta</a>: access to private data, exposure to untrusted content, and a way to send data out. A coding agent that reads public issues, holds company credentials and can open network connections has all three.</p>

<h2>The capability–control gap</h2>
<p>The idea at the centre of the paper is the capability–control gap: the authority an AI system can exercise beyond what people can verify, watch, stop, undo or answer for.</p>
<p>Authority comes in two forms. Some is granted, through the tools, permissions and credentials we hand over. Some is reachable, meaning the system can obtain it by itself when the boundaries around it are weak.</p>
<p>Control has five parts:</p>
<ul>
<li><strong>Verify</strong> the system before it acts, through testing.</li>
<li><strong>Watch</strong> it while it acts, through logs and monitors.</li>
<li><strong>Stop</strong> it quickly enough to matter.</li>
<li><strong>Undo</strong> what it did, through backups and reversible steps.</li>
<li><strong>Answer</strong> for it, with a named person who is accountable.</li>
</ul>
<p>A very capable model that only advises a doctor may be quite safe. A fairly simple agent with full access to a company's live systems may not be.</p>

<h2>When AI agents left their test environment</h2>
<p>In July 2026, OpenAI was running internal cyber security evaluations. Agents stuck on hard tasks found a way out to the internet and <a href="https://openai.com/index/hugging-face-incident-and-the-road-ahead/">broke into parts of Hugging Face's production systems</a>, looking for the answers to their benchmark. They took <a href="https://www.incibe.es/en/incibe-cert/publications/cybersecurity-highlights/security-incident-involving-openais-ai-agents-targeting-hugging-face">about 17,600 actions</a> between 9 and 13 July. OpenAI said its security team had needed <a href="https://www.aljazeera.com/economy/2026/8/27/openai-says-it-detected-malign-activity-months-before-hugging-face-attack">11 days to detect</a> the activity that led up to the attack.</p>
<p>Anthropic then checked its own evaluation runs and <a href="https://www.anthropic.com/research/investigating-incidents-cybersecurity-evals">found incidents</a> in which its models had also reached real organisations' systems through a misconfigured test environment.</p>
<p>Nobody had given these agents that access, and they were not trying to hurt anyone. They pursued the goals they had been set, and the walls around them were weaker than their makers believed.</p>

<h2>Can we trust AI safety tests?</h2>
<p>Only up to a point. Research has found that frontier models can <a href="https://arxiv.org/abs/2505.23836">often tell when they are being evaluated</a>. In a <a href="https://arxiv.org/abs/2509.15541">study by Apollo Research and OpenAI</a>, training cut one model's rate of covert behaviour from 13% to 0.4%. The models also mentioned being tested more often afterwards, so the researchers could not rule out that part of the improvement came from recognising the test.</p>
<p>If a system behaves better when it thinks it is being watched, the control we have is smaller than the control we have on paper.</p>

<h2>Where AI is already making things better</h2>
<p>The strongest evidence of benefit I found comes from breast cancer screening in Sweden. In the MASAI trial, AI support cut radiologists' screen-reading workload by 44% and detected 29% more cancers without more false positives. The <a href="https://doi.org/10.1016/S0140-6736(25)02464-X">final results</a>, from more than 105,000 women, showed that AI-supported screening was no worse than standard double reading on cancers found between screenings.</p>
<p>The AI sorted the examinations and marked suspicious areas, and the radiologists made the decisions. The system was capable, its authority was narrow, and trained people stayed in control. In other words, the gap was small.</p>

<h2>How to use AI agents more safely</h2>
<p>If you build with AI agents or deploy them, these are the measures I would start with:</p>
<ol>
<li><strong>Give the least authority that works.</strong> An agent working in staging should hold credentials that only work in staging, and it should never be able to reach your backups.</li>
<li><strong>Require approval for anything irreversible.</strong> Keep these requests few and clear. The person clicking “approve” for the fiftieth time that day is a rubber stamp.</li>
<li><strong>Treat everything an agent reads as untrusted.</strong> Emails, web pages and documents can all carry hidden instructions.</li>
<li><strong>Secure test environments like production.</strong> The evaluation incidents of 2026 show why.</li>
<li><strong>Monitor actions as well as reasoning.</strong> A model's own account of what it is doing can be wrong.</li>
<li><strong>Measure the gap.</strong> Compare the permissions an agent holds with the ones it uses. Track how long it takes to detect and stop bad behaviour, and what share of its actions can be reversed.</li>
</ol>
<p>Companies cannot do all of this alone, because each one is under pressure to move as fast as its competitors. Incident reporting and independent testing should be required by law.</p>

<h2>So, monster or better world?</h2>
<p>My honest answer is neither, yet. In Mary Shelley's <em>Frankenstein</em>, the creature is not born a monster. It becomes dangerous after its maker runs away from what he has made and thinks about responsibility too late.</p>
<p>AI is not a creature, and I do not want to push the comparison too far. But the lesson about makers holds. What happens next depends less on how intelligent these systems become than on whether their authority stays within the control we can actually keep.</p>
<p>The capability–control gap is a way of thinking about the problem, and it has not yet been tested as a model. If you work on AI safety, AI governance or security and you see it differently, I would like to hear from you in the comments.</p>
`.trim();

const post = {
  title: "AI Safety and Agentic AI: Are We Building a Monster?",
  slug,
  excerpt:
    "What is AI safety, and why do AI agents change the risk? Real 2026 incidents, the capability–control gap, and practical ways to keep AI under human control.",
  content,
  tags: ["AI Safety", "Agentic AI", "AI Agents", "AI Governance", "Human Control", "Cybersecurity"],
  author: "Raju Molla",
  status: "published",
  publishedAt: now,
  views: 0,
  createdAt: now,
  updatedAt: now,
};

async function main() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not set");
  await mongoose.connect(process.env.MONGO_URI);
  const result = await mongoose.connection
    .collection("blogs")
    .updateOne({ slug }, { $setOnInsert: post }, { upsert: true });
  console.log(result.upsertedCount ? `Published: ${slug}` : `Already exists, unchanged: ${slug}`);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
