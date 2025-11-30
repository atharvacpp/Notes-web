import "./Stickywall.css"

function Upcoming({notes,setNotes,prev,list,tags}) {
    const updateNoteTitle = (id, value) => {
        setNotes(prev.map(n => n.id === id ? { ...n, title: value } : n));
    };

    const updateNoteTime = (id, value) => {
        setNotes(prev.map(n => n.id === id ? { ...n, dueTime: value } : n));
    };

    const updateNoteContent = (id, value) => {
        setNotes(prev.map(n => n.id === id ? { ...n, content: value } : n));
    };

    const deleteNote = (id) => {
        setNotes(prev.filter(n => n.id !== id));
    };
    return (
        <div>
            <h1>Upcoming</h1>
            <div className="notes-container">
                {notes.map(note => (
                    <div className="note" key={note.id} style={{ backgroundColor: note.color }}>
                        <textarea className="note-title"  placeholder="Title..." value = {note.title} onChange={(e) => updateNoteTitle(note.id, e.target.value)}></textarea>
                        <textarea className="note-content" placeholder="Write your note..." value = {note.content} onChange={(e) => updateNoteContent(note.id, e.target.value)}></textarea>
                        <input
                            type="datetime-local"
                            className="note-time"
                            value={note.dueTime}
                            onChange={(e) => updateNoteTime(note.id, e.target.value)}
                        />
                        <select
                            className="note-list-type"
                            value={note.type}
                            onChange={(e) =>
                                setNotes(prev =>
                                    prev.map(n =>
                                        n.id === note.id ? { ...n, type: e.target.value } : n
                                    )
                                )
                            }
                        >
                            <option value="General">General</option> <option value="Personal" disabled selected>Personal</option> <option value="Work">Work</option> {list.map(list=>{return(<option key = {list.name} value = {`${list.name}`}>{`${list.name}`}</option>)})}</select>
                        <select
                            className="note-tag-type"
                            value={note.tag}
                            onChange={(e) => {
                                setNotes(prev=>prev.map(n=>n.id ===note.id ? {...n,tag:e.target.value}:n))
                            }}
                        >
                            <option value="" selected></option>
                            {tags.map(tag => { return (<option key={tag} value={tag}>{`${tag}`}</option>) })}</select>
                        <button className="delete-btn" onClick={() => deleteNote(note.id)}>✕</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Upcoming