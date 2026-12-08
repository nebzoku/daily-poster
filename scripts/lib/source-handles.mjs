// Instagram handles for the news sources the briefs come from (Ben, 8 Dec 2026: @ the BBC, the Guardian and the rest
// in the captions, as with the type designers in type-handles.mjs). Keys are brief.story.source exactly as the brief
// writes it. Only add a handle that has been checked on the account itself (a wrong guess tags a stranger); a source
// without one stays plain text. Ben checks and adds them.
export const SOURCE_HANDLES = {
  "The Guardian": "guardian",   // Ben, 8 Dec 2026
  "BBC News": "bbcnews",   // Ben, 8 Dec 2026
  "Al Jazeera": "aljazeeraenglish",   // Ben, 8 Dec 2026
  "NPR": "npr",   // Ben, 8 Dec 2026
};
// "The Guardian" → "@guardian" when known, otherwise the name as written.
export const tagSource = (name) => { const h = SOURCE_HANDLES[name]; return h ? `@${h.replace(/^@/, "")}` : name; };
