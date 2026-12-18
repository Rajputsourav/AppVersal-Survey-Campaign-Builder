import React, { useMemo, useState } from "react";
import {
  LayoutDashboard, FileText, Palette, Smartphone, Plus, Trash2, Eye,
  ChevronDown, ChevronRight, Check, Upload, X, CircleHelp, Settings2,
  Sparkles, Monitor, Save, Copy, RotateCcw, ArrowLeft, ArrowRight
} from "lucide-react";

const initialQuestions = [
  {
    title: "How was your experience today?",
    subtitle: "We'd love to hear your thoughts.",
    options: ["Excellent", "Good", "Average", "Poor"],
    comments: true,
    logic: false
  },
  {
    title: "What can we improve?",
    subtitle: "Choose the area that matters most to you.",
    options: ["Product quality", "Customer support", "Delivery", "Pricing"],
    comments: false,
    logic: false
  }
];

const initialStyle = {
  background: "#ffffff",
  backdrop: "#182033",
  opacity: 42,
  delay: 0,
  radius: [18, 18, 18, 18],
  titleColor: "#172033",
  titleFont: "Inter",
  titleSize: 21,
  titleWeight: "700",
  titleAlign: "left",
  subtitleColor: "#778196",
  subtitleSize: 13,
  optionLayout: "radio",
  optionHeight: 44,
  optionSpacing: 10,
  optionRadius: 12,
  optionBorder: "#e1e6ef",
  optionText: "#35415a",
  optionBg: "#ffffff",
  selectedBorder: "#6558e8",
  selectedText: "#5144d8",
  selectedBg: "#f2f0ff",
  buttonText: "#ffffff",
  buttonBg: "#6558e8",
  buttonBorder: "#6558e8",
  buttonHeight: 46,
  buttonWidth: "100%",
  buttonRadius: [12, 12, 12, 12],
  fullWidth: true,
  crossEnabled: true,
  crossStyle: "round",
  crossColor: "#6b7280",
  thankTitleColor: "#172033",
  thankSubtitleColor: "#778196",
  thankButtonBg: "#6558e8",
  thankButtonText: "#ffffff"
};

function Field({ label, children, hint }) {
  return <label className="field"><span className="field-label">{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}
function TextInput({ value, onChange, placeholder }) {
  return <input className="control" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />;
}
function NumberInput({ value, onChange, min = 0, max = 100 }) {
  return <input className="control" type="number" min={min} max={max} value={value} onChange={e => onChange(Math.max(min, Math.min(max, Number(e.target.value))))} />;
}
function ColorInput({ label, value, onChange }) {
  return <Field label={label}><div className="color-control"><input type="color" value={value} onChange={e => onChange(e.target.value)} /><TextInput value={value} onChange={onChange} /></div></Field>;
}
function Toggle({ value, onChange, label }) {
  return <div className="toggle-row"><span>{label}</span><button className={`toggle ${value ? "on" : ""}`} onClick={() => onChange(!value)} aria-label={label}><span /></button></div>;
}
function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return <section className="settings-section"><button className="section-heading" onClick={() => setOpen(!open)}><span>{title}</span>{open ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}</button>{open && <div className="section-content">{children}</div>}</section>;
}
function Segmented({ value, options, onChange }) {
  return <div className="segmented">{options.map(o => <button key={o.value} className={value === o.value ? "active" : ""} onClick={() => onChange(o.value)}>{o.label}</button>)}</div>;
}
function Preview({ questions, style, intro, thankYou, activeQuestion, setActiveQuestion, selected, setSelected, onNext, previewPage, setPreviewPage }) {
  const q = questions[Math.min(activeQuestion, questions.length - 1)] || questions[0];
  const radius = style.radius.map(v => `${v}px`).join(" ");
  const buttonRadius = style.buttonRadius.map(v => `${v}px`).join(" ");
  return <div className="preview-area">
    <div className="preview-top"><div><span className="eyebrow">LIVE PREVIEW</span><h2>Survey experience</h2><p>Changes update instantly</p></div><div className="preview-device-label"><Smartphone size={15}/> Mobile</div></div>
    <div className="phone-wrap">
      <div className="phone">
        <div className="phone-notch"><span /></div>
        <div className="phone-screen" style={{background: style.backdrop}}>
          <div className="survey-card" style={{background: style.background, borderRadius: radius}}>
            {style.crossEnabled && <button className={`preview-cross ${style.crossStyle}`} style={{color: style.crossColor}} onClick={() => setPreviewPage("closed")}><X size={15}/></button>}
            {previewPage === "closed" ? <div className="closed-preview"><Sparkles size={28}/><h3>Survey closed</h3><p>Preview the campaign again from the controls.</p><button className="primary-small" onClick={() => setPreviewPage("question")}>Reopen preview</button></div> :
            previewPage === "thank" || (thankYou.enabled && activeQuestion >= questions.length) ?
              <div className="thank-preview">
                {thankYou.media && <img src={thankYou.media} alt="Thank you media" />}
                <div className="thank-check"><Check size={25}/></div>
                <h3 style={{color: style.thankTitleColor}}>{thankYou.title || "Thank you!"}</h3>
                <p style={{color: style.thankSubtitleColor}}>{thankYou.subtitle || "Your response has been recorded."}</p>
                <button className="preview-cta" style={{background: style.thankButtonBg, color: style.thankButtonText, borderRadius: buttonRadius}} onClick={() => setPreviewPage("question")}>{thankYou.button || "Done"}</button>
              </div> :
              <div className="question-preview">
                <div className="progress-line"><span style={{width: `${((activeQuestion + 1) / questions.length) * 100}%`, background: style.buttonBg}} /></div>
                {intro.show && activeQuestion === 0 && <div className="intro-chip">{intro.title || "Quick survey"} · {intro.subtitle || "A few questions for you"}</div>}
                <div className="question-count">QUESTION {activeQuestion + 1} OF {questions.length}</div>
                <h3 style={{color: style.titleColor, fontFamily: style.titleFont, fontSize: style.titleSize, fontWeight: style.titleWeight, textAlign: style.titleAlign}}>{q?.title || "Your question goes here"}</h3>
                <p className="question-subtitle" style={{color: style.subtitleColor, fontSize: style.subtitleSize}}>{q?.subtitle || "Add a description to your question."}</p>
                <div className={`preview-options ${style.optionLayout === "checkbox" ? "checkbox-options" : ""}`} style={{gap: style.optionSpacing}}>
                  {(q?.options || []).map((option, index) => {
                    const isSelected = selected[activeQuestion] === index;
                    return <button key={index} className={`preview-option ${isSelected ? "selected" : ""}`} style={{minHeight: style.optionHeight, borderRadius: style.optionRadius, borderColor: isSelected ? style.selectedBorder : style.optionBorder, color: isSelected ? style.selectedText : style.optionText, background: isSelected ? style.selectedBg : style.optionBg}} onClick={() => setSelected({...selected, [activeQuestion]: index})}>
                      <span className={`choice-indicator ${style.optionLayout}`} style={{borderColor: isSelected ? style.selectedBorder : style.optionBorder, background: isSelected ? style.selectedBorder : "transparent"}}>{isSelected && <Check size={11}/>}</span>{option}
                    </button>;
                  })}
                </div>
                {q?.comments && <textarea className="preview-comment" placeholder="Add your comments (optional)..." />}
                <button className="preview-cta" style={{background: style.buttonBg, color: style.buttonText, borderColor: style.buttonBorder, height: style.buttonHeight, width: style.fullWidth ? "100%" : style.buttonWidth, borderRadius: buttonRadius}} onClick={onNext}>{activeQuestion === questions.length - 1 ? "Submit survey" : "Continue"} <ArrowRight size={16}/></button>
                <div className="preview-footer">Powered by <b>AppVersal</b></div>
              </div>
            }
          </div>
        </div>
      </div>
      <div className="preview-controls"><button onClick={() => {setActiveQuestion(Math.max(0, activeQuestion - 1)); setPreviewPage("question");}}><ArrowLeft size={14}/> Previous</button><span>Interactive preview</span><button onClick={() => {setActiveQuestion(0); setSelected({}); setPreviewPage("question");}}>Restart <RotateCcw size={14}/></button></div>
    </div>
  </div>;
}

export default function App() {
  const [tab, setTab] = useState("content");
  const [contentSection, setContentSection] = useState("intro");
  const [intro, setIntro] = useState({count: 2, title: "Quick survey", subtitle: "A few questions for you", show: true});
  const [questions, setQuestions] = useState(initialQuestions);
  const [thankYou, setThankYou] = useState({enabled: true, title: "Thank you for your feedback!", subtitle: "Your response helps us improve.", button: "Done", redirect: "none", url: "", media: ""});
  const [style, setStyle] = useState(initialStyle);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [selected, setSelected] = useState({});
  const [previewPage, setPreviewPage] = useState("question");
  const [campaignName, setCampaignName] = useState("Customer feedback survey");
  const [savedMessage, setSavedMessage] = useState("");
  const [logicRules, setLogicRules] = useState([{condition: "Excellent", redirect: "Question 2"}]);

  const updateStyle = (key, value) => setStyle(prev => ({...prev, [key]: value}));
  const updateQuestion = (index, key, value) => setQuestions(prev => prev.map((q, i) => i === index ? {...q, [key]: value} : q));
  const updateCount = count => {
    const nextCount = Math.max(1, Math.min(20, Number(count)));
    setIntro({...intro, count: nextCount});
    setQuestions(prev => Array.from({length: nextCount}, (_, i) => prev[i] || {title: `Question ${i + 1}`, subtitle: "Tell us more about your experience.", options: ["Option 1", "Option 2"], comments: false, logic: false}));
    setActiveQuestion(Math.min(activeQuestion, nextCount - 1));
  };
  const addOption = index => updateQuestion(index, "options", [...questions[index].options, `Option ${questions[index].options.length + 1}`]);
  const removeOption = (index, optionIndex) => updateQuestion(index, "options", questions[index].options.filter((_, i) => i !== optionIndex));
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({campaignName, intro, questions, thankYou, style, logicRules}, null, 2)], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "survey-campaign.json"; a.click(); URL.revokeObjectURL(url);
    setSavedMessage("Campaign configuration exported.");
    setTimeout(() => setSavedMessage(""), 2500);
  };
  const importJson = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.questions) setQuestions(data.questions);
        if (data.intro) setIntro(data.intro);
        if (data.thankYou) setThankYou(data.thankYou);
        if (data.style) setStyle({...initialStyle, ...data.style});
        if (data.campaignName) setCampaignName(data.campaignName);
        if (data.logicRules) setLogicRules(data.logicRules);
        setSavedMessage("Campaign configuration imported.");
      } catch { setSavedMessage("Invalid JSON file."); }
    };
    reader.readAsText(file);
  };
  const activeQ = questions[contentSection.startsWith("q") ? Number(contentSection.slice(1)) : 0];

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Sparkles size={18}/></div><div><strong>AppVersal</strong><small>Campaign Studio</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="side-item selected"><LayoutDashboard size={17}/> Survey builder</button>
      <button className="side-item"><FileText size={17}/> Campaigns <span className="side-badge">1</span></button>
      <button className="side-item"><Settings2 size={17}/> Settings</button>
      <div className="sidebar-bottom"><div className="avatar">SS</div><div><b>Survey workspace</b><small>Free plan</small></div><ChevronDown size={15}/></div>
    </aside>

    <main className="main-panel">
      <header className="topbar">
        <div className="breadcrumb">Campaigns <ChevronRight size={14}/> <b>New campaign</b></div>
        <div className="top-actions"><span className="autosaved"><span className="dot"/> Live changes</span><button className="outline-button" onClick={exportJson}><Save size={15}/> Export</button><button className="primary-button" onClick={exportJson}><Check size={15}/> Publish config</button></div>
      </header>
      <div className="page-heading"><div><div className="eyebrow">CAMPAIGN BUILDER</div><h1>Build your survey</h1><p>Configure your content and design, and preview it in real time.</p></div><div className="campaign-name"><FileText size={17}/><input value={campaignName} onChange={e => setCampaignName(e.target.value)} /></div></div>

      <div className="builder-layout">
        <div className="editor-column">
          <div className="editor-tabs">
            <button className={tab === "content" ? "active" : ""} onClick={() => setTab("content")}><FileText size={16}/> Content</button>
            <button className={tab === "styling" ? "active" : ""} onClick={() => setTab("styling")}><Palette size={16}/> Styling</button>
          </div>
          {tab === "content" ? <div className="editor-content">
            <div className="content-nav">
              <button className={contentSection === "intro" ? "active" : ""} onClick={() => setContentSection("intro")}><span className="nav-number">01</span><span>Introduction<small>Campaign setup</small></span></button>
              {questions.map((q, i) => <button key={i} className={contentSection === `q${i}` ? "active" : ""} onClick={() => {setContentSection(`q${i}`); setActiveQuestion(i); setPreviewPage("question");}}><span className="nav-number">{String(i + 2).padStart(2, "0")}</span><span>Question {i + 1}<small>{q.title || "Untitled question"}</small></span></button>)}
              <button className={contentSection === "thank" ? "active" : ""} onClick={() => setContentSection("thank")}><span className="nav-number">✓</span><span>Thank you page<small>Completion screen</small></span></button>
            </div>
            <div className="form-pane">
              {contentSection === "intro" ? <>
                <div className="pane-title"><div><h2>Introduction page</h2><p>Set up the structure and welcome message.</p></div><span className="status-pill"><span className="dot"/> Active</span></div>
                <Section title="Welcome content"><Toggle label="Show introduction in preview" value={intro.show} onChange={v => setIntro({...intro, show: v})}/><Field label="Welcome title"><TextInput value={intro.title} onChange={v => setIntro({...intro, title: v})}/></Field><Field label="Description"><TextInput value={intro.subtitle} onChange={v => setIntro({...intro, subtitle: v})}/></Field></Section>
                <Section title="Survey structure"><Field label="Number of questions" hint="Each survey page contains one question."><NumberInput value={intro.count} min={1} max={20} onChange={updateCount}/></Field><div className="info-note"><CircleHelp size={16}/><span>Questions are generated automatically. You can edit each one from the list.</span></div></Section>
                <div className="pane-bottom"><span>{questions.length} question pages</span><button className="primary-button" onClick={() => {setContentSection("q0"); setActiveQuestion(0);}}>Edit questions <ArrowRight size={15}/></button></div>
              </> : contentSection.startsWith("q") ? <>
                <div className="pane-title"><div><h2>Question {Number(contentSection.slice(1)) + 1}</h2><p>Write your question and configure answer options.</p></div><span className="status-pill">Question page</span></div>
                <Section title="Question content"><Field label="Question title"><TextInput value={activeQ?.title || ""} onChange={v => updateQuestion(Number(contentSection.slice(1)), "title", v)} placeholder="Enter your question"/></Field><Field label="Description / subtitle"><TextInput value={activeQ?.subtitle || ""} onChange={v => updateQuestion(Number(contentSection.slice(1)), "subtitle", v)} placeholder="Optional supporting text"/></Field></Section>
                <Section title="Answer options"><div className="option-editor">{(activeQ?.options || []).map((option, i) => <div className="option-edit-row" key={i}><span className="option-index">{String(i + 1).padStart(2, "0")}</span><TextInput value={option} onChange={v => updateQuestion(Number(contentSection.slice(1)), "options", activeQ.options.map((o, oi) => oi === i ? v : o))}/><button className="icon-button danger" disabled={activeQ.options.length <= 2} onClick={() => removeOption(Number(contentSection.slice(1)), i)} title="Delete option"><Trash2 size={15}/></button></div>)}</div><button className="add-option" onClick={() => addOption(Number(contentSection.slice(1)))}><Plus size={16}/> Add option</button><small className="hint">At least 2 options are required. Add as many as you need.</small></Section>
                <Section title="Additional comments"><Toggle label="Allow respondents to leave comments" value={activeQ?.comments || false} onChange={v => updateQuestion(Number(contentSection.slice(1)), "comments", v)}/></Section>
                <Section title="Conditional logic" defaultOpen={false}><Toggle label="Enable logic for this question" value={activeQ?.logic || false} onChange={v => updateQuestion(Number(contentSection.slice(1)), "logic", v)}/>{activeQ?.logic && <><p className="logic-description">Redirect respondents based on their selected answer (mock rules).</p>{logicRules.map((rule, i) => <div className="logic-row" key={i}><select className="control" value={rule.condition} onChange={e => setLogicRules(logicRules.map((r, ri) => ri === i ? {...r, condition: e.target.value} : r))}>{activeQ.options.map(o => <option key={o}>{o}</option>)}</select><span>go to</span><select className="control" value={rule.redirect} onChange={e => setLogicRules(logicRules.map((r, ri) => ri === i ? {...r, redirect: e.target.value} : r))}>{questions.map((q, qi) => <option key={qi}>Question {qi + 1}</option>)}<option>Thank you page</option></select><button className="icon-button danger" onClick={() => setLogicRules(logicRules.filter((_, ri) => ri !== i))}><Trash2 size={14}/></button></div>)}<button className="add-option" onClick={() => setLogicRules([...logicRules, {condition: activeQ.options[0], redirect: "Question 2"}])}><Plus size={15}/> Add condition</button></>}</Section>
                <div className="pane-bottom"><button className="outline-button" onClick={() => setContentSection(Number(contentSection.slice(1)) === 0 ? "intro" : `q${Number(contentSection.slice(1)) - 1}`)}><ArrowLeft size={15}/> Previous</button><button className="primary-button" onClick={() => {const i = Number(contentSection.slice(1)); if (i < questions.length - 1) {setContentSection(`q${i + 1}`); setActiveQuestion(i + 1)} else setContentSection("thank");}}>{Number(contentSection.slice(1)) === questions.length - 1 ? "Thank you page" : "Next question"} <ArrowRight size={15}/></button></div>
              </> : <>
                <div className="pane-title"><div><h2>Thank you page</h2><p>Customize the screen shown after submission.</p></div></div>
                <Section title="Completion screen"><Toggle label="Enable thank you page" value={thankYou.enabled} onChange={v => setThankYou({...thankYou, enabled: v})}/>{thankYou.enabled && <><Field label="Thank you title"><TextInput value={thankYou.title} onChange={v => setThankYou({...thankYou, title: v})}/></Field><Field label="Description"><TextInput value={thankYou.subtitle} onChange={v => setThankYou({...thankYou, subtitle: v})}/></Field><Field label="CTA button text"><TextInput value={thankYou.button} onChange={v => setThankYou({...thankYou, button: v})}/></Field><Field label="Redirect behavior"><select className="control" value={thankYou.redirect} onChange={e => setThankYou({...thankYou, redirect: e.target.value})}><option value="none">No redirect</option><option value="url">Redirect to URL</option></select></Field>{thankYou.redirect === "url" && <Field label="Redirect URL"><TextInput value={thankYou.url} onChange={v => setThankYou({...thankYou, url: v})} placeholder="https://example.com"/></Field>}<Field label="Upload image / GIF"><input className="file-control" type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={e => {const file = e.target.files?.[0]; if(file) {const reader = new FileReader(); reader.onload = ev => setThankYou({...thankYou, media: ev.target.result}); reader.readAsDataURL(file);}}}/></Field></>}</Section>
                <div className="pane-bottom"><span>Completion settings</span><button className="primary-button" onClick={() => {setPreviewPage("thank"); setActiveQuestion(questions.length);}}>Preview thank you <Eye size={15}/></button></div>
              </>}
            </div>
          </div> : <div className="styling-content">
            <div className="pane-title"><div><h2>Appearance & styling</h2><p>Fine-tune every part of the mobile survey.</p></div><button className="reset-button" onClick={() => setStyle(initialStyle)}><RotateCcw size={14}/> Reset</button></div>
            <Section title="Survey appearance"><ColorInput label="Card background" value={style.background} onChange={v => updateStyle("background", v)}/><Field label="Corner radius (px)"><div className="four-values">{style.radius.map((v, i) => <NumberInput key={i} value={v} max={50} onChange={n => updateStyle("radius", style.radius.map((x, j) => j === i ? n : x))}/>)}</div><small>Top left · Top right · Bottom right · Bottom left</small></Field><Field label="Display delay (seconds)"><NumberInput value={style.delay} max={60} onChange={v => updateStyle("delay", v)}/></Field><ColorInput label="Backdrop color" value={style.backdrop} onChange={v => updateStyle("backdrop", v)}/><Field label="Backdrop opacity (%)"><NumberInput value={style.opacity} max={100} onChange={v => updateStyle("opacity", v)}/></Field></Section>
            <Section title="Question title"><ColorInput label="Text color" value={style.titleColor} onChange={v => updateStyle("titleColor", v)}/><Field label="Font family"><select className="control" value={style.titleFont} onChange={e => updateStyle("titleFont", e.target.value)}><option>Inter</option><option>Arial</option><option>Georgia</option><option>Verdana</option><option>system-ui</option></select></Field><Field label="Font size (px)"><NumberInput value={style.titleSize} min={10} max={40} onChange={v => updateStyle("titleSize", v)}/></Field><Field label="Font weight"><select className="control" value={style.titleWeight} onChange={e => updateStyle("titleWeight", e.target.value)}><option value="400">Regular</option><option value="500">Medium</option><option value="600">Semibold</option><option value="700">Bold</option></select></Field><Field label="Alignment"><Segmented value={style.titleAlign} options={[{label:"Left",value:"left"},{label:"Center",value:"center"},{label:"Right",value:"right"}]} onChange={v => updateStyle("titleAlign", v)}/></Field></Section>
            <Section title="Subtitle"><ColorInput label="Text color" value={style.subtitleColor} onChange={v => updateStyle("subtitleColor", v)}/><Field label="Font size (px)"><NumberInput value={style.subtitleSize} min={9} max={24} onChange={v => updateStyle("subtitleSize", v)}/></Field></Section>
            <Section title="Option list"><Field label="Option layout"><Segmented value={style.optionLayout} options={[{label:"Radio",value:"radio"},{label:"Checkbox",value:"checkbox"}]} onChange={v => updateStyle("optionLayout", v)}/></Field><Field label="Option height (px)"><NumberInput value={style.optionHeight} min={30} max={80} onChange={v => updateStyle("optionHeight", v)}/></Field><Field label="Option spacing (px)"><NumberInput value={style.optionSpacing} max={30} onChange={v => updateStyle("optionSpacing", v)}/></Field><Field label="Corner radius (px)"><NumberInput value={style.optionRadius} max={30} onChange={v => updateStyle("optionRadius", v)}/></Field><ColorInput label="Border color" value={style.optionBorder} onChange={v => updateStyle("optionBorder", v)}/><ColorInput label="Text color" value={style.optionText} onChange={v => updateStyle("optionText", v)}/><ColorInput label="Background" value={style.optionBg} onChange={v => updateStyle("optionBg", v)}/></Section>
            <Section title="Selected option"><ColorInput label="Border color" value={style.selectedBorder} onChange={v => updateStyle("selectedBorder", v)}/><ColorInput label="Text color" value={style.selectedText} onChange={v => updateStyle("selectedText", v)}/><ColorInput label="Background" value={style.selectedBg} onChange={v => updateStyle("selectedBg", v)}/></Section>
            <Section title="CTA button"><Toggle label="Occupy full width" value={style.fullWidth} onChange={v => updateStyle("fullWidth", v)}/><ColorInput label="Button background" value={style.buttonBg} onChange={v => updateStyle("buttonBg", v)}/><ColorInput label="Button text" value={style.buttonText} onChange={v => updateStyle("buttonText", v)}/><ColorInput label="Border color" value={style.buttonBorder} onChange={v => updateStyle("buttonBorder", v)}/><Field label="Height (px)"><NumberInput value={style.buttonHeight} min={30} max={80} onChange={v => updateStyle("buttonHeight", v)}/></Field><Field label="Width"><TextInput value={style.buttonWidth} onChange={v => updateStyle("buttonWidth", v)} placeholder="100%, 240px"/></Field><Field label="Corner radius (TL, TR, BR, BL)"><div className="four-values">{style.buttonRadius.map((v, i) => <NumberInput key={i} value={v} max={50} onChange={n => updateStyle("buttonRadius", style.buttonRadius.map((x, j) => j === i ? n : x))}/>)}</div></Field></Section>
            <Section title="Cross button"><Toggle label="Show close / cross button" value={style.crossEnabled} onChange={v => updateStyle("crossEnabled", v)}/><Field label="Button style"><Segmented value={style.crossStyle} options={[{label:"Round",value:"round"},{label:"Plain",value:"plain"}]} onChange={v => updateStyle("crossStyle", v)}/></Field><ColorInput label="Cross color" value={style.crossColor} onChange={v => updateStyle("crossColor", v)}/></Section>
            <Section title="Thank you page"><ColorInput label="Title color" value={style.thankTitleColor} onChange={v => updateStyle("thankTitleColor", v)}/><ColorInput label="Subtitle color" value={style.thankSubtitleColor} onChange={v => updateStyle("thankSubtitleColor", v)}/><ColorInput label="Button background" value={style.thankButtonBg} onChange={v => updateStyle("thankButtonBg", v)}/><ColorInput label="Button text" value={style.thankButtonText} onChange={v => updateStyle("thankButtonText", v)}/></Section>
            <div className="styling-footer"><button className="outline-button" onClick={() => setStyle(initialStyle)}><RotateCcw size={15}/> Reset styles</button><span>All changes apply live</span></div>
          </div>}
        </div>
        <Preview questions={questions} style={style} intro={intro} thankYou={thankYou} activeQuestion={activeQuestion} setActiveQuestion={setActiveQuestion} selected={selected} setSelected={setSelected} previewPage={previewPage} setPreviewPage={setPreviewPage} onNext={() => {if(activeQuestion < questions.length - 1) {setActiveQuestion(activeQuestion + 1); setContentSection(`q${activeQuestion + 1}`);} else if(thankYou.enabled) {setActiveQuestion(questions.length); setPreviewPage("thank");} else {setPreviewPage("closed");}}}/>
      </div>
      {savedMessage && <div className="toast"><Check size={16}/>{savedMessage}</div>}
      <footer className="app-footer"><span>© 2026 AppVersal Campaign Studio</span><span><span className="dot"/> Draft · Changes are live</span></footer>
    </main>
  </div>;
}