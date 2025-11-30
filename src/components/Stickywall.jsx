import "./Stickywall.css"
import { useState } from "react"

function Stickywall({ prev, notes, setNotes, today, list, tags }) {

    const COLORS = ["#fffa8b", "#ffd4d4", "#d4ffe1", "#d4e6ff", "#ffe4b5"];

    const addNote = () => {
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const Newnote = {
            id: Date.now(),
            type: "General",
            tag: "",
            title: "",
            content: "",
            color: color,
            dueTime: ""
        };
        setNotes([...prev, Newnote])
    }
    const updateNoteTitle = (id, value) => {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, title: value } : n));
    };

    const updateNoteTime = (id, value) => {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, dueTime: value } : n));
    };

    const updateNoteContent = (id, value) => {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, content: value } : n));
    };

    const deleteNote = (id) => {
        setNotes(prev => prev.filter(n => n.id !== id));
    };
    return (<>
        <h1>Sticky Wall</h1>
        <div className="sticky-wall">
            <button className="add-note-btn" onClick={addNote}>+ Add Note</button>

            <div className="notes-container">
                {notes.map(note => (
                    <div
                        key={note.id}
                        className={`note ${note.dueTime && note.dueTime < today ? "expired" : ""}`}
                        style={{ backgroundColor: note.color }}
                    >
                        <textarea
                            className="note-title"
                            placeholder="Title..."
                            value={note.title}
                            onChange={(e) => updateNoteTitle(note.id, e.target.value)}
                        />
                        <textarea
                            className="note-content"
                            placeholder="Write your note..."
                            value={note.content}
                            onChange={(e) => updateNoteContent(note.id, e.target.value)}
                        />
                        <input
                            type="date"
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
                            <option value="General" disabled>General</option> <option value="Personal">Personal</option> <option value="Work">Work</option> {list.map(list => { return (<option key={list.name} value={`${list.name}`}>{`${list.name}`}</option>) })}</select>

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
        </div >

    </>
    )
}

export default Stickywall
