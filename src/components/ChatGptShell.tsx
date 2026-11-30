import React from 'react';
/* The ChatGPT frame the Wix page lives in: sidebar, header, the app pane, the floating composer.
   mode "page": the Wix page fills the pane. mode "split": the chat thread sits left, the Wix page stays as a live tab on the right. */
const IC = {
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg>',
  lib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 15l4-4 4 4 3-3 5 5"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V6M6 11l6-6 6 6"/></svg>',
};
const I = ({ k }: { k: keyof typeof IC }) => <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: IC[k] }} />;

export function Composer({ placeholder = 'Tell Wix what you want to do' }: { placeholder?: string }) {
  return (
    <form className="composer" onSubmit={e => e.preventDefault()}>
      <input aria-label="Message" placeholder={placeholder} autoComplete="off" />
      <span className="tag"><span className="appdot">WIX</span>Wix</span>
      <button className="send" aria-label="Send"><I k="up" /></button>
    </form>
  );
}

export function ChatGptShell({ children, thread, mode = 'page', placeholder }: { children: React.ReactNode; thread?: React.ReactNode; mode?: 'page' | 'split'; placeholder?: string }) {
  return (
    <div className="app sb-shell">
      <nav className="side">
        <div className="brand">ChatGPT</div>
        <button className="nav-item new"><I k="edit" />New chat</button>
        <button className="nav-item"><I k="search" />Search chats</button>
        <button className="nav-item"><I k="lib" />Library</button>
        <div className="nav-label">Apps</div>
        <button className="nav-item active"><span className="appdot">WIX</span>Wix</button>
        <button className="nav-item"><span className="appdot">C</span>Canva</button>
        <button className="nav-item"><span className="appdot">F</span>Figma</button>
        <div className="nav-label">Recents</div>
        <button className="nav-item">Weekly meal plan</button><button className="nav-item">Lease renewal email</button><button className="nav-item">Trip to Lisbon</button>
        <div className="foot"><span className="avatar">A</span><span>Adam</span></div>
      </nav>
      <main className={mode === 'split' ? 'split' : ''}>
        <section className="convo">
          <div className="chead">ChatGPT <span>6.1</span></div>
          <div className="thread">{thread}</div>
          <div className="cwrap"><Composer placeholder={placeholder} /></div>
        </section>
        <section className="pane">
          <div className="phead"><span className="appdot">WIX</span><b>Wix</b><span className="sp8" /></div>
          <div className="pbody">{children}</div>
          <div className="float"><Composer placeholder={placeholder} /></div>
        </section>
      </main>
    </div>
  );
}

export const UserMessage = ({ children }: { children: React.ReactNode }) => <div className="msg u">{children}</div>;
export const AgentMessage = ({ children }: { children: React.ReactNode }) => <div className="msg a">{children}</div>;
export const ToolLine = ({ children }: { children: React.ReactNode }) => <span className="tool"><span className="appdot">WIX</span>{children}</span>;
