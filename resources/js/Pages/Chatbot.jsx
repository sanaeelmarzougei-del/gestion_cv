import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const SUGGESTIONS = [
    "Comment améliorer mon CV ?",
    "Prépare-moi pour un entretien",
    "Quelles compétences sont les plus demandées ?",
    "Aide-moi à rédiger une introduction",
];
export default function Chatbot() {
    const [messages, setMessages] = useState([{
        role: 'assistant',
        content: "Bonjour ! Je suis votre assistant IA spécialisé en emploi et recrutement. Comment puis-je vous aider aujourd'hui ? 👋"
    }]);
    const [input,   setInput]   = useState('');
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);
    const endRef = useRef(null);
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    const send = async () => {
        const text = input.trim();
        if (!text || loading) return;
        setMessages(prev => [...prev, { role: 'user', content: text }]);
        setInput('');
        setLoading(true);
        try {
            const res = await axios.post(route('chatbot.send'), { message: text, history });
            setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
            setHistory(res.data.history);
        } catch {
            setMessages(prev => [...prev, { role: 'assistant', content: "Une erreur est survenue. Réessayez." }]);
        }
        setLoading(false);
    };
    return (
        <AuthenticatedLayout header={<h2 style={s.title}>💬 Assistant IA</h2>}>
            <Head title="Assistant IA" />
            <div style={s.wrap}>
                <div style={s.head}>
                    <div style={s.botAvatar}>🤖</div>
                    <div>
                        <div style={s.botName}>Assistant IA — Emploi & Recrutement</div>
                        <div style={s.botStatus}><span style={s.dot} /> En ligne</div>
                    </div>
                </div>
                <div style={s.messages}>
                    {messages.map((m, i) => (
                        <div key={i} style={{...s.msgRow, justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start'}}>
                            {m.role === 'assistant' && <div style={s.msgAvatar}>🤖</div>}
                            <div style={{...s.bubble, ...(m.role === 'user' ? s.bubbleUser : s.bubbleBot)}}>{m.content}</div>
                        </div>
                    ))}
                    {loading && (
                        <div style={{...s.msgRow, justifyContent: 'flex-start'}}>
                            <div style={s.msgAvatar}>🤖</div>
                            <div style={{...s.bubble, ...s.bubbleBot, color:'#90a4ae', letterSpacing:3, fontSize:18}}>● ● ●</div>
                        </div>
                    )}
                    <div ref={endRef} />
                </div>
                {messages.length <= 1 && (
                    <div style={s.suggestions}>{SUGGESTIONS.map((sg, i) => (
                            <button key={i} style={s.sugBtn} onClick={() => setInput(sg)}>{sg}</button> ))}
                    </div>
                )}
                <div style={s.inputRow}>
                    <input style={s.input} placeholder="Écrivez votre message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()} />
                    <button style={{...s.sendBtn, opacity: loading ? .6 : 1}} onClick={send} disabled={loading}>Envoyer ↗ </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

const s = {
    title:     {fontSize:22, fontWeight:700, color:'#0a2540', margin:0},
    wrap:      {background:'#fff', border:'1px solid #e8edf2', borderRadius:12, display:'flex', flexDirection:'column', height:'calc(100vh - 160px)'},
    head:      {padding:'18px 24px', borderBottom:'1px solid #e8edf2', display:'flex', alignItems:'center', gap:12},
    botAvatar: {width:44, height:44, background:'#e3f2fd', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22},
    botName:   {fontSize:15, fontWeight:700, color:'#0a2540'},
    botStatus: {fontSize:12, color:'#2e7d32', display:'flex', alignItems:'center', gap:5, marginTop:2},
    dot:       {width:7, height:7, background:'#2e7d32', borderRadius:'50%', display:'inline-block'},
    messages:  {flex:1, overflowY:'auto', padding:'20px 24px', display:'flex', flexDirection:'column', gap:14},
    msgRow:    {display:'flex', alignItems:'flex-end', gap:8},
    msgAvatar: {width:32, height:32, background:'#e3f2fd', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0},
    bubble:    {maxWidth:'72%', padding:'12px 16px', borderRadius:12, fontSize:14, lineHeight:1.7, whiteSpace:'pre-wrap'},
    bubbleBot: {background:'#f3f6f9', color:'#1a2a3a', borderRadius:'4px 12px 12px 12px'},
    bubbleUser:{background:'#0073b1', color:'#fff', borderRadius:'12px 4px 12px 12px'},
    suggestions:{padding:'0 24px 12px', display:'flex', flexWrap:'wrap', gap:8},
    sugBtn:    {padding:'8px 14px', background:'#f3f6f9', border:'1px solid #e8edf2', borderRadius:20, fontSize:13, color:'#0073b1', cursor:'pointer', fontWeight:500},
    inputRow:  {padding:'16px 24px', borderTop:'1px solid #e8edf2', display:'flex', gap:10},
    input:     {flex:1, padding:'12px 16px', border:'1px solid #e8edf2', borderRadius:24, fontSize:14, outline:'none', background:'#f3f6f9'},
    sendBtn:   {padding:'12px 24px', background:'#0073b1', color:'#fff', border:'none', borderRadius:24, fontSize:14, fontWeight:600, cursor:'pointer'},
};