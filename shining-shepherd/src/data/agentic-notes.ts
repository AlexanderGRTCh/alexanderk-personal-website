import retrieval from './agentic-retrieval.json';
import orchestration from './agentic-orchestration.json';
import operations from './agentic-operations.json';
import fieldwork from './agentic-fieldwork.json';

export const base = '/projects/agentic-system/';
export const mapUrl = base + 'architecture/';
interface EngineeringNote {
  slug: string;
  title: string;
  summary: string;
  decision: string;
  stack: string[];
  sections: {
    id?: string;
    heading: string;
    body: string;
    table?: { columns: string[]; rows: string[][] };
  }[];
}

export const notes: EngineeringNote[] = [...retrieval, ...orchestration, ...operations, ...fieldwork];
export const noteUrl = (slug: string) => base + slug + '/';

export const stages = [
  { id: 'request', name: 'Receive the request', step: 'Start', text: 'A person asks for work. A lead session takes responsibility for the reply.', links: [['session-entry','Desktop and phone intake'], ['agent-team','Lead agents and specialists']] },
  { id: 'context', name: 'Find the right context', step: 'Read', text: 'The lead looks up instructions, a source file or the conversation behind a decision.', links: [['subject-rules','Rules by subject'], ['project-map','Project map'], ['memory-retrieval','Memory and transcripts']] },
  { id: 'work', name: 'Prepare the work', step: 'Act', text: 'The lead calls a tool or delegates a scoped task, then inspects the result.', links: [['shared-tools','Shared tool bridge'], ['worker-supervision','Worker supervision'], ['compute-limits','Compute limits']] },
  { id: 'decision', name: 'Decide what ships', step: 'Decide', text: 'Reviewers can challenge the result. I accept or reject changes and authorize the release.', links: [['review-and-release','Review and release'], ['review-evaluation','How I evaluate findings']] }
];
