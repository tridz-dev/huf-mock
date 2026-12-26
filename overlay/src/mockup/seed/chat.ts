/**
 * Seed rows for the chat area. Replaces the base seed for the DocTypes listed.
 *
 * - Agent Conversation: the Recents rail and the chat header.
 * - Agent Message: the transcript. Rows with kind 'Tool Result' are tool steps (shown when the agent has
 *   show_tool_execution_details = 1). `<artifact ...>` tags in content render as artifact cards.
 * - Agent Run: one finished run per agent reply, so the chat finds no stopped, failed or pending runs.
 */
import { ago } from '../synth';
const ME = 'maya@acme.example'; // same as seed.ts (importing it here would be circular)

type Row = Record<string, unknown>;

/** [id, title, agent, minutes since last activity, project] */
const CONVERSATIONS: [string, string, string, number, string?][] = [
  ['CONV-1001', 'Q4 pricing for Al Noor Trading', 'Sales Assistant', 4],
  ['CONV-1002', 'Unmatched bank lines this week', 'Invoice Reconciler', 55],
  ['CONV-1003', 'Ticket #4821 refund request', 'Support Triage', 130],
  ['CONV-1004', 'Draft quotation for 40 laptops', 'Sales Assistant', 600, 'PROJ-001'],
  ['CONV-1005', 'Onboarding plan for Daniel', 'HR Onboarding', 1500],
  ['CONV-1006', 'Monday leadership digest', 'Weekly Digest', 3000],
  ['CONV-1007', 'Lead score for Gulf Hospitality Group', 'Lead Qualifier', 4400],
  ['CONV-1008', 'Overdue invoices over AED 50k', 'Invoice Reconciler', 9000],
];

/** A transcript step: user text, agent text, or a tool step [tool name, args, result]. */
type Step =
  | { user: string }
  | { agent: string; model?: string }
  | { tool: string; args: Row; result: unknown };

const QUOTE_ARTIFACT = `<artifact type="document" title="Quotation SAL-QTN-2026-00418">
# Quotation SAL-QTN-2026-00418

**Customer:** Al Noor Trading LLC, Dubai
**Valid until:** 15 January 2027
**Price list:** Gold

| # | Item | Qty | Rate (AED) | Amount (AED) |
|---|---|---|---|---|
| 1 | Dell Latitude 7450, 32 GB, 1 TB | 40 | 4,150 | 166,000 |
| 2 | Volume discount (6%) | | | -9,960 |
| 3 | Dell ProSupport, 3 years | 40 | 310 | 12,400 |
| | **Total before VAT** | | | **168,440** |
| | VAT 5% | | | 8,422 |
| | **Grand total** | | | **176,862** |

Delivery from the Dubai warehouse within 5 working days of the purchase order.
</artifact>`;

const STORIES: Record<string, Step[]> = {
  'CONV-1001': [
    { user: 'What is our best price for 40 Dell Latitude 7450 laptops for Al Noor Trading?' },
    { tool: 'get_item_price', args: { item_code: 'DELL-LAT-7450', customer: 'Al Noor Trading LLC', qty: 40 },
      result: { price_list: 'Gold', rate: 4150, currency: 'AED', volume_discount: 0.06, stock_dubai: 52 } },
    { agent: 'Al Noor Trading is on the **Gold** price list. For 40 × Dell Latitude 7450:\n\n| Item | Qty | Rate | Amount |\n|---|---|---|---|\n| Dell Latitude 7450 | 40 | AED 4,150 | AED 166,000 |\n| Volume discount (6%) | | | − AED 9,960 |\n| **Total** | | | **AED 156,040** |\n\nStock is available in the Dubai warehouse (52 units). Shall I draft the quotation?' },
    { user: 'Yes, draft it and add the 3-year warranty.' },
    { tool: 'create_document', args: { doctype: 'Quotation', party_name: 'Al Noor Trading LLC', items: 2 },
      result: { name: 'SAL-QTN-2026-00418', docstatus: 0, grand_total: 176862 } },
    { agent: `Done. Quotation **SAL-QTN-2026-00418** is saved as a draft with the 3-year ProSupport warranty (AED 12,400). I can email it to Khalid Mansour (khalid@alnoor.example) when you are ready.\n\n${QUOTE_ARTIFACT}` },
  ],
  'CONV-1002': [
    { user: 'Which bank lines from this week are still unmatched?' },
    { tool: 'list_bank_transactions', args: { bank_account: 'Emirates NBD - Current', status: 'Unreconciled', from_date: '2026-12-21' },
      result: { count: 4 } },
    { agent: 'Four lines on **Emirates NBD - Current** are still open:\n\n| Date | Description | Amount (AED) | Likely match |\n|---|---|---|---|\n| 21 Dec | TRF FROM DESERT ROSE CAFE | 18,900 | ACC-SINV-2026-01187 |\n| 22 Dec | CHQ 004512 | 4,250 | none found |\n| 23 Dec | POS SETTLEMENT | 31,075.50 | 3 invoices, sum matches |\n| 24 Dec | DEWA DEC-26 | −2,310 | Purchase Invoice draft |\n\nI can reconcile the first and third now. The cheque needs a person to check.' },
    { user: 'Reconcile the two you are sure about.' },
    { agent: 'Reconciled **2 lines** (AED 49,975.50). Cheque 004512 is flagged for Omar in Accounts with a note.' },
  ],
  'CONV-1003': [
    { user: 'Summarise ticket #4821 and suggest a reply.' },
    { agent: '**Ticket #4821**, Fatima Al Zaabi, Palm Interiors\n\n- Ordered 12 office chairs on SO-2026-00932, 2 arrived damaged.\n- Asking for a refund on the 2 chairs, not a replacement.\n- Priority: **Medium**, customer for 3 years, no previous claims.\n\nSuggested reply:\n\n> Dear Fatima, sorry the two chairs arrived damaged. I have raised a credit note of AED 1,780 for them; it will reach your account within 5 working days. Our courier will collect the damaged chairs on Monday.' },
    { user: 'Send it and raise the credit note.' },
    { agent: 'Sent the reply and created **Credit Note ACC-SINV-RET-2026-00044** (AED 1,780) as a draft for approval.' },
  ],
  'CONV-1004': [
    { user: 'Draft a quotation for 40 laptops for Al Noor, mid-range spec.' },
    { agent: 'I drafted **SAL-QTN-2026-00402** for 40 × HP EliteBook 840 G11 at AED 3,620 each (AED 144,800). Want me to compare it with the Dell option?' },
  ],
  'CONV-1005': [
    { user: 'Make a first-week plan for Daniel Okafor, joining as a sales executive on Sunday.' },
    { agent: '**Daniel Okafor, week 1**\n\n1. **Sunday:** laptop, ERPNext login, HR policies walkthrough.\n2. **Monday:** CRM training with Priya, shadow two client calls.\n3. **Tuesday:** product catalogue and the Gold/Silver price lists.\n4. **Wednesday:** first quotation with review.\n5. **Thursday:** check-in with Maya and goals for month one.\n\nShall I add these as ToDos for Daniel and his manager?' },
  ],
  'CONV-1006': [
    { user: 'Prepare the Monday digest.' },
    { agent: '**Week 51 summary**\n\n- **Sales:** AED 1.24M booked, up 12% on last week. Biggest deal: Al Noor Trading.\n- **Cash:** AED 486k collected, 9 invoices overdue (AED 212k).\n- **Support:** 41 tickets closed, median first reply 38 minutes.\n\nSent to the leadership list.' },
  ],
  'CONV-1007': [
    { user: 'Score the new lead from Gulf Hospitality Group.' },
    { agent: 'Score **82 / 100**. 14 hotels in the UAE, asked for a demo of the procurement module, budget confirmed for Q1. I booked a discovery call with Rania Saeed on Tuesday at 11:00.' },
  ],
  'CONV-1008': [
    { user: 'List overdue invoices over AED 50k.' },
    { agent: '| Customer | Invoice | Due | Amount (AED) |\n|---|---|---|---|\n| Marina Logistics | ACC-SINV-2026-01102 | 18 days ago | 84,300 |\n| Oasis Facilities | ACC-SINV-2026-01131 | 9 days ago | 61,750 |\n| Falcon Retail | ACC-SINV-2026-01090 | 25 days ago | 52,000 |\n\nShall I send reminder emails?' },
  ],
};

const MODEL: Record<string, string> = {
  'Sales Assistant': 'gpt-5.1', 'Invoice Reconciler': 'claude-sonnet-5-5', 'Support Triage': 'gemini-3-pro',
  'Lead Qualifier': 'gpt-5.1-mini', 'HR Onboarding': 'claude-haiku-5-5', 'Weekly Digest': 'gpt-5.1',
};

const conversations: Row[] = [];
const messages: Row[] = [];
const runs: Row[] = [];
let msgNo = 2001;
let runNo = 5001;

for (const [id, title, agent, minutes, project] of CONVERSATIONS) {
  const steps = STORIES[id] ?? [];
  conversations.push({
    name: id, title, agent, owner: ME, user: ME, is_active: 1, status: 'Active', total_messages: steps.length,
    creation: ago(minutes + steps.length + 30), modified: ago(minutes), last_activity: ago(minutes),
    channel: 'Chat', project: project ?? '', model: MODEL[agent] ?? '', tools_enabled: 1,
    execution_host: 'server', host_device_id: '', host_label: '',
  });
  let run = '';
  steps.forEach((step, i) => {
    const at = ago(minutes + steps.length - i);
    const base = { conversation: id, agent, owner: ME, creation: at, modified: at, visibility: 'Visible', status: '', tool_name: '', tool_status: '', tool_call_id: '', tool_args: '' };
    if ('user' in step) {
      run = `RUN-${runNo++}`;
      runs.push({
        name: run, conversation: id, agent, status: 'Success', is_child: 0, error_message: '', prompt: step.user,
        model: MODEL[agent] ?? 'gpt-5.1', provider: '', sequence: runNo, creation: at, modified: at, owner: ME,
        input_tokens: 4200 + i * 310, output_tokens: 620 + i * 40, total_cost: 0.02, duration_ms: 3400,
      });
      messages.push({ ...base, name: `MSG-${msgNo++}`, role: 'user', kind: 'Message', content: step.user, is_agent_message: 0, agent_run: run });
    } else if ('tool' in step) {
      messages.push({
        ...base, name: `MSG-${msgNo++}`, role: 'agent', kind: 'Tool Result', is_agent_message: 1, agent_run: run,
        content: JSON.stringify(step.result), tool_name: step.tool, tool_status: 'Completed',
        tool_call_id: `call_${msgNo}`, tool_args: JSON.stringify(step.args),
      });
    } else {
      messages.push({ ...base, name: `MSG-${msgNo++}`, role: 'agent', kind: 'Message', content: step.agent, is_agent_message: 1, agent_run: run, status: 'Success' });
    }
  });
}

export default {
  'Agent Conversation': conversations,
  'Agent Message': messages,
  'Agent Run': runs,
} as Record<string, Row[]>;
